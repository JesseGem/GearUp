import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

function MechanicScheduleScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Schedule</Text>
      <Text style={styles.body}>See today's jobs and upcoming appointments.</Text>
    </View>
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
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Manage your mechanic profile and certifications.</Text>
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
