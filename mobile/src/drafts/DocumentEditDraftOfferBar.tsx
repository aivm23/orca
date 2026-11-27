import { Pressable, Text, View } from 'react-native'
import { intlLocaleFor } from '../i18n/ui-intl-locale'
import { useMobileTranslation, useMobileUiLocale } from '../i18n/use-mobile-translation'
import { mobileSessionReviewCommentStylesSheet } from '../source-control/review/review-notes/mobile-session-review-comment-styles'
import { pressedStyle } from '../theme/mobile-theme'
import { useMobileColors } from '../theme/use-mobile-color-scheme'
import type { DocumentEditDraftOffer } from './use-document-edit-draft'
import { useThemedStyles } from '../theme/themed-styles'

function savedAtLabel(savedAt: number, locale: string): string {
  const saved = new Date(savedAt)
  const today = saved.toDateString() === new Date().toDateString()
  return new Intl.DateTimeFormat(locale, {
    ...(today ? {} : { month: 'short', day: 'numeric' }),
    hour: 'numeric',
    minute: '2-digit'
  }).format(saved)
}

/** The editor's floating bar while edits from before a kill wait for Restore or Discard. */
export function DocumentEditDraftOfferBar({
  offer,
  bottom,
  onDiscard,
  onRestore,
  onCopy
}: {
  offer: DocumentEditDraftOffer
  bottom: number
  onDiscard: () => void
  onRestore: () => void
  onCopy: () => void
}) {
  const styles = useThemedStyles(mobileSessionReviewCommentStylesSheet)
  const colors = useMobileColors()
  const t = useMobileTranslation()
  const intlLocale = intlLocaleFor(useMobileUiLocale())
  const time = savedAtLabel(offer.savedAt, intlLocale)
  return (
    <View pointerEvents="box-none" style={[styles.markdownFloatingBar, { bottom }]}>
      <Text
        style={[
          styles.markdownFloatingStatus,
          offer.baseMatches ? null : { color: colors.statusAmber }
        ]}
        numberOfLines={2}
      >
        {offer.baseMatches
          ? t('files.unsavedEditsOffer.unsavedFrom', 'Unsaved edits from {{time}}', { time })
          : t(
              'files.unsavedEditsOffer.changedSince',
              'Changed on desktop since your edits from {{time}}',
              { time }
            )}
      </Text>
      <View style={styles.markdownFloatingActions}>
        <Pressable
          style={({ pressed }) => [styles.markdownFloatingButton, pressed && pressedStyle]}
          onPress={onDiscard}
          accessibilityRole="button"
        >
          <Text style={styles.markdownFloatingButtonText}>
            {t('files.unsavedEditsOffer.discard', 'Discard')}
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.markdownFloatingButton,
            styles.markdownSaveButton,
            pressed && pressedStyle
          ]}
          onPress={offer.baseMatches ? onRestore : onCopy}
          accessibilityRole="button"
        >
          <Text style={styles.markdownFloatingButtonText}>
            {offer.baseMatches
              ? t('files.unsavedEditsOffer.restore', 'Restore')
              : t('files.unsavedEditsOffer.copyMyEdits', 'Copy My Edits')}
          </Text>
        </Pressable>
      </View>
    </View>
  )
}
