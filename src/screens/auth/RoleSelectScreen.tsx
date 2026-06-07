import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import { useAuth } from '../../hooks/useAuth';

type RoleSelectScreenProps = NativeStackScreenProps<RootStackParamList, 'RoleSelect'>;

const roles = [
  { label: 'Owner', screen: 'OwnerTabs', role: 'owner' as const },
  { label: 'Dealer', screen: 'DealerTabs', role: 'dealer' as const },
  { label: 'Mechanic', screen: 'MechanicTabs', role: 'mechanic' as const },
  { label: 'Towing', screen: 'TowingTabs', role: 'towing' as const },
] as const;

export function RoleSelectScreen({ navigation }: RoleSelectScreenProps) {
  const { setRole } = useAuth();

  const handleSelect = async (screen: keyof RootStackParamList, role: typeof roles[number]['role']) => {
    await setRole(role);
    navigation.navigate(screen as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose your role</Text>
      <Text style={styles.subtitle}>GearUp will tailor the experience to your workflow.</Text>
      <View style={styles.cards}>
        {roles.map(role => (
          <TouchableOpacity
            key={role.label}
            style={styles.roleCard}
            onPress={() => handleSelect(role.screen, role.role)}
          >
            <Text style={styles.roleLabel}>{role.label}</Text>
            <Text style={styles.roleHint}>Get started with {role.label.toLowerCase()} tools.</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backLink}>
        <Text style={styles.backLinkText}>Return to sign in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    color: '#6b7280',
    marginBottom: 24,
  },
  cards: {
    width: '100%',
  },
  roleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
  },
  roleLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  roleHint: {
    color: '#6b7280',
  },
  backLink: {
    alignItems: 'center',
    marginTop: 24,
  },
  backLinkText: {
    color: '#2563eb',
    fontWeight: '700',
  },
});
