import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography } from '@/theme';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.searchBarPlaceholder}>
          <Text style={styles.searchBarText}>Search pages, titles, tags…</Text>
        </View>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Search</Text>
          <Text style={styles.placeholderBody}>
            Full-text search across page titles, content, and tags will appear here.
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
    gap: 12,
  },
  searchBarPlaceholder: {
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  searchBarText: {
    ...typography.body,
    color: colors.textDisabled,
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
