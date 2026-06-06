import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../hooks/useAuth';

export type MechanicTabParamList = {
  Schedule: undefined;
  History: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MechanicTabParamList>();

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
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Manage your mechanic profile and certifications.</Text>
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
