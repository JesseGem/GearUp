import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

function DealerInventoryScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Inventory</Text>
      <Text style={styles.body}>Manage stock, view vehicle listings, and update availability.</Text>
    </View>
  );
}

function DealerOrdersScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Orders</Text>
      <Text style={styles.body}>Review incoming orders and track deliveries.</Text>
    </View>
  );
}

function DealerProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Update dealer details and access account management tools.</Text>
    </View>
  );
}

export function DealerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#111827',
        tabBarStyle: { backgroundColor: '#f9fafb', borderTopColor: '#e5e7eb' },
      }}
    >
      <Tab.Screen name="Inventory" component={DealerInventoryScreen} />
      <Tab.Screen name="Orders" component={DealerOrdersScreen} />
      <Tab.Screen name="Profile" component={DealerProfileScreen} />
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
