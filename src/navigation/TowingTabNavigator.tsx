import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../hooks/useAuth';

export type TowingTabParamList = {
  Dispatch: undefined;
  Fleet: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TowingTabParamList>();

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
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Update your towing profile and dispatch preferences.</Text>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => {
          logout();
          navigation.navigate('Login');
        }}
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
