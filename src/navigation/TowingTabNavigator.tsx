import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDashboard } from '../hooks/useDashboard';

export type TowingTabParamList = {
  Dispatch: undefined;
  Fleet: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TowingTabParamList>();

function TowingDispatchScreen() {
  const fallback = useMemo(() => ({
    role: 'towing' as const,
    title: 'Towing Dashboard',
    intro: 'Monitor fleet status, dispatched calls, and vehicle locations.',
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

function TowingFleetScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Fleet</Text>
      <Text style={styles.body}>Track vehicle availability and maintenance status.</Text>
    </View>
  );
}

function TowingProfileScreen() {
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Update your towing profile and dispatch preferences.</Text>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutLabel}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

export function TowingTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#111827',
        tabBarStyle: { backgroundColor: '#f9fafb', borderTopColor: '#e5e7eb' },
      }}
    >
      <Tab.Screen name="Dispatch" component={TowingDispatchScreen} />
      <Tab.Screen name="Fleet" component={TowingFleetScreen} />
      <Tab.Screen name="Profile" component={TowingProfileScreen} />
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
