import { spacing } from '../../../../theme/mobile-theme'
import { themedStyleSheet } from '../../../../theme/themed-styles'
import { composerInputStylesSheet } from '../../../../components/composer-input/composer-input-styles'

/** Space above the composer box; the queue box above reaches through it. */
export const COMPOSER_INSET_TOP = 6
/** How far a box docked on the composer's top edge reaches under it, past its rounded corners. */
export const COMPOSER_TUCK = 12

export const mobileNativeChatComposerStylesSheet = themedStyleSheet((_colors, scheme) => ({
  composerInset: {
    paddingHorizontal: spacing.md,
    paddingTop: COMPOSER_INSET_TOP,
    paddingBottom: spacing.sm
  },
  bar: composerInputStylesSheet.resolve(scheme).box,
  leadingControls: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm
  },
  // One line while dictating: a long computer name truncates instead of wrapping and growing the composer.
  dictationLeading: {
    flexWrap: 'nowrap'
  }
}))
