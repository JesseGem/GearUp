import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

function TowingDispatchScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Dispatch</Text>
      <Text style={styles.body}>Manage active requests and assign trucks to calls.</Text>
    </View>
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
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Update your towing profile and dispatch preferences.</Text>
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
