import { View, Text } from 'react-native'
import { useMobileTranslation } from '../../i18n/use-mobile-translation'
import { AuthFailedBannerActions } from './AuthFailedBannerActions'
import { authFailedBannerStylesSheet } from './auth-failed-banner-styles'
import { useThemedStyles } from '../../theme/themed-styles'

// Transient auth failure may leave desktop pairing valid (#5200); offer fresh-client/handshake Retry before disruptive re-pair.
export function AuthFailedBanner({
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
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>
        {t(
          'components.authFailedBanner.message',
          'Authentication failed — try reconnecting first; if it keeps failing, re-pair from desktop.'
        )}
      </Text>
      <View style={styles.actions}>
        <AuthFailedBannerActions
          canRetry={canRetry}
          onRetry={onRetry}
          onRepair={onRepair}
          onRemove={onRemove}
        />
      </View>
    </View>
  )
}
