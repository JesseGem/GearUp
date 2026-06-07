import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDashboard } from '../../hooks/useDashboard';

export function MechanicHomeScreen() {
  const navigation = useNavigation<any>();
  const fallback = useMemo(() => ({
    role: 'mechanic' as const,
    title: 'Mechanic Dashboard',
    intro: 'Track work orders, parts inventory, and team performance.',
    stats: [],
  }), []);
  const dashboard = useDashboard(fallback);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>{dashboard.title}</Text>
      <Text style={styles.intro}>{dashboard.intro}</Text>
      {dashboard.stats.length > 0 && (
        <View style={styles.cardRow}>
          {dashboard.stats.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      )}
      <View style={styles.section}>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.actionLabel}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f3f4f6',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  intro: {
    color: '#6b7280',
    marginBottom: 24,
    fontSize: 16,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    color: '#6b7280',
    marginTop: 8,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  actionButton: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  actionLabel: {
    color: '#f9fafb',
    fontWeight: '700',
  },
});
