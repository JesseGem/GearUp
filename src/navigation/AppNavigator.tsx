import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { RoleSelectScreen } from '../screens/auth/RoleSelectScreen';
import { OwnerTabNavigator } from './OwnerTabNavigator';
import { DealerTabNavigator } from './DealerTabNavigator';
import { MechanicTabNavigator } from './MechanicTabNavigator';
import { TowingTabNavigator } from './TowingTabNavigator';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  RoleSelect: undefined;
  OwnerTabs: undefined;
  DealerTabs: undefined;
  MechanicTabs: undefined;
  TowingTabs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#1f2937' },
          headerTintColor: '#f9fafb',
          contentStyle: { backgroundColor: '#f3f4f6' },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Welcome Back', headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: 'Create Account' }}
        />
        <Stack.Screen
          name="RoleSelect"
          component={RoleSelectScreen}
          options={{ title: 'Choose Your Role' }}
        />
        <Stack.Screen
          name="OwnerTabs"
          component={OwnerTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DealerTabs"
          component={DealerTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MechanicTabs"
          component={MechanicTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TowingTabs"
          component={TowingTabNavigator}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
