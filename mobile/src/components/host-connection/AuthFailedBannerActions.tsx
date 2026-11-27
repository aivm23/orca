import { Pressable, Text } from 'react-native'
import { useMobileTranslation } from '../../i18n/use-mobile-translation'
import { pressedStyle } from '../../theme/mobile-theme'
import { useMobileColors } from '../../theme/use-mobile-color-scheme'
import { authFailedBannerStylesSheet } from './auth-failed-banner-styles'
import { useThemedStyles } from '../../theme/themed-styles'

// Native offers reconnect/re-pair/remove; web sibling offers only shell-routed re-pair because reconnect is null and removal refuses.
export function AuthFailedBannerActions({
  canRetry,
  onRetry,
  onRepair,
  onRemove
}: {
  canRetry: boolean
  onRetry: () => void
  onRepair: () => void
  onRemove: () => void
}) {
  const styles = useThemedStyles(authFailedBannerStylesSheet)
  const t = useMobileTranslation()
  const colors = useMobileColors()
  return (
    <>
      {canRetry && (
        <Pressable
          style={({ pressed }) => [styles.action, pressed && pressedStyle]}
          onPress={onRetry}
        >
          <Text style={styles.actionText}>{t('common.retry', 'Retry')}</Text>
        </Pressable>
      )}
      <Pressable
        style={({ pressed }) => [styles.action, pressed && pressedStyle]}
        onPress={onRepair}
      >
        <Text style={styles.actionText}>
          {t('components.authFailedBannerActions.repair', 'Re-pair')}
        </Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.action, pressed && pressedStyle]}
        onPress={onRemove}
      >
        <Text style={[styles.actionText, { color: colors.statusRed }]}>
          {t('common.remove', 'Remove')}
        </Text>
      </Pressable>
    </>
  )
}
