import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/AuthContext';
import { colors, typography } from '@/theme';

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.welcomeCard}>
          <Text style={styles.greeting}>
            {`Welcome back${user?.name ? `, ${user.name}` : ''}`}
          </Text>
          <Text style={styles.subtitle}>
            Your organisation&#39;s knowledge base
          </Text>
        </View>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Dashboard</Text>
          <Text style={styles.placeholderBody}>
            Recent pages, announcements, and quick links will appear here.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surfaceSubtle,
  },
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  welcomeCard: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 20,
  },
  greeting: {
    ...typography.h3,
    color: colors.textOnPrimary,
    marginBottom: 4,
  },
  subtitle: {
    ...typography.body,
    color: colors.primaryLight,
  },
  placeholder: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  placeholderTitle: {
    ...typography.h4,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  placeholderBody: {
    ...typography.body,
    color: colors.textDisabled,
    textAlign: 'center',
  },
});
