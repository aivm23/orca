import { ActivityIndicator, Pressable, Text, View } from 'react-native'
import { useMobileTranslation } from '../i18n/use-mobile-translation'
import { useThemedStyles } from '../theme/themed-styles'
import { useMobileColors } from '../theme/use-mobile-color-scheme'
import { stylesSheet } from './mobile-session-styles'

/** A terminal tab still opening; once its recovery parks, it says so and offers Retry. */
export function MobileSessionPendingTerminalState({
  title,
  parked,
  onRetry
}: {
  title: string
  parked: boolean
  onRetry: () => void
}): React.JSX.Element {
  const colors = useMobileColors()
  const styles = useThemedStyles(stylesSheet)
  const t = useMobileTranslation()
  return (
    <View style={styles.emptyState}>
      {!parked && <ActivityIndicator size="small" color={colors.textSecondary} />}
      <Text style={styles.emptyText}>
        {parked
          ? t(
              'session.activeContent.terminalTakingLonger',
              'Terminal is taking longer than expected'
            )
          : title || t('session.activeContent.loadingTerminal', 'Loading terminal')}
      </Text>
      {parked && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t(
            'session.activeContent.retryLoadingTerminal',
            'Retry loading terminal'
          )}
          style={({ pressed }) => [styles.createButton, pressed && styles.newTerminalButtonPressed]}
          onPress={onRetry}
        >
          <Text style={styles.createButtonText}>{t('common.retry', 'Retry')}</Text>
        </Pressable>
      )}
    </View>
  )
}
