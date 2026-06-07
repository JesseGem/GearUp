import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDashboard } from '../hooks/useDashboard';

export type MechanicTabParamList = {
  Schedule: undefined;
  History: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MechanicTabParamList>();

function MechanicScheduleScreen() {
  const fallback = useMemo(() => ({
    role: 'mechanic' as const,
    title: 'Mechanic Dashboard',
    intro: 'Track work orders, parts inventory, and team performance.',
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

function MechanicHistoryScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>History</Text>
      <Text style={styles.body}>Review past repairs and completed vehicle work.</Text>
    </View>
  );
}

function MechanicProfileScreen() {
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Manage your mechanic profile and certifications.</Text>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutLabel}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

export function MechanicTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#111827',
        tabBarStyle: { backgroundColor: '#f9fafb', borderTopColor: '#e5e7eb' },
      }}
    >
      <Tab.Screen name="Schedule" component={MechanicScheduleScreen} />
      <Tab.Screen name="History" component={MechanicHistoryScreen} />
      <Tab.Screen name="Profile" component={MechanicProfileScreen} />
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
