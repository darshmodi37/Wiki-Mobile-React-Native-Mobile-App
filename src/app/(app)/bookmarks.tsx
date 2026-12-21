import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography } from '@/theme';

export default function BookmarksScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Saved Pages</Text>
          <Text style={styles.placeholderBody}>
            Pages you bookmark will appear here for quick access.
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
