import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

function OwnerDashboardScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Owner Dashboard</Text>
      <Text style={styles.body}>Track vehicles, performance, and active jobs from one place.</Text>
    </View>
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
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Manage account settings, company details, and billing info.</Text>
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
    flex: 1,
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
  },
});
