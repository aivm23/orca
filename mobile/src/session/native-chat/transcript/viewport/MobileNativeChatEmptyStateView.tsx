import type { ReactNode } from 'react'
import { Text, View } from 'react-native'
import type { NativeChatEmptyStateCopy } from '../../../../../../src/shared/native-chat/native-chat-empty-state'
import { stylesSheet } from '../../mobile-native-chat-view-styles'
import { useThemedStyles } from '../../../../theme/themed-styles'

export function MobileNativeChatEmptyStateView({
  copy,
  picture
}: {
  copy: NativeChatEmptyStateCopy
  /** Who the chat is with, above its title. */
  picture?: ReactNode
}) {
  const styles = useThemedStyles(stylesSheet)
  return (
    <View style={styles.center}>
      {picture ? <View style={styles.emptyPicture}>{picture}</View> : null}
      <Text style={styles.emptyTitle}>{copy.title}</Text>
      <Text style={styles.emptySubtitle}>{copy.subtitle}</Text>
    </View>
  )
}
