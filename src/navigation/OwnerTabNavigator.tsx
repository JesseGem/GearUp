import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDashboard } from '../hooks/useDashboard';

export type OwnerTabParamList = {
  Dashboard: undefined;
  Jobs: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<OwnerTabParamList>();

function OwnerDashboardScreen() {
  const { token } = useAuth();
  const fallback = useMemo(() => ({
    role: 'owner' as const,
    title: 'Owner Dashboard',
    intro: 'Track vehicles, performance, and active jobs from one place.',
    stats: [],
  }), []);
  const dashboard = useDashboard(fallback);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>{dashboard.title}</Text>
      <Text style={styles.body}>{dashboard.intro}</Text>
      {dashboard.stats.length > 0 && (
        <View style={styles.statsContainer}>
          {dashboard.stats.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

function OwnerJobsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Jobs</Text>
      <Text style={styles.body}>Review open jobs, assign tasks, and monitor progress.</Text>
    </View>
  );
}

function OwnerProfileScreen() {
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Manage account settings, company details, and billing info.</Text>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutLabel}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

export function OwnerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#111827',
        tabBarStyle: { backgroundColor: '#f9fafb', borderTopColor: '#e5e7eb' },
      }}
    >
      <Tab.Screen name="Dashboard" component={OwnerDashboardScreen} />
      <Tab.Screen name="Jobs" component={OwnerJobsScreen} />
      <Tab.Screen name="Profile" component={OwnerProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 24,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 12,
    color: '#111827',
  },
  body: {
    color: '#6b7280',
    fontSize: 16,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    color: '#6b7280',
    marginTop: 6,
    fontSize: 14,
  },
  logoutButton: {
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: '#111827',
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutLabel: {
    color: '#f9fafb',
    fontWeight: '700',
  },
});
