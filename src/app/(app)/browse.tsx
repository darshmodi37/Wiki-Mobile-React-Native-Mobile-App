import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography } from '@/theme';

export default function BrowseScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Browse</Text>
          <Text style={styles.placeholderBody}>
            Nested folder tree and pages will appear here.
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
