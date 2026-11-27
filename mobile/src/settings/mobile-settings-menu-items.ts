import {
  Bell,
  Globe,
  Info,
  MessageSquare,
  Mic,
  SunMoon,
  Terminal,
  Wrench
} from 'lucide-react-native'
import type { MobileSettingsMenuItem } from './mobile-settings-menu'
import type { Translate } from '../i18n/mobile-i18n'

export function mobileSettingsMenuItems(
  push: (route: string) => void,
  t: Translate
): MobileSettingsMenuItem[] {
  return [
    {
      id: 'appearance',
      label: t('settings.menuItems.appearance', 'Appearance'),
      icon: SunMoon,
      onPress: () => push('/appearance-settings')
    },
    {
      id: 'terminal',
      label: t('settings.menuItems.terminal', 'Terminal'),
      icon: Terminal,
      onPress: () => push('/terminal-settings')
    },
    {
      id: 'nativeChat',
      label: t('settings.menuItems.chatUi', 'Chat UI'),
      icon: MessageSquare,
      onPress: () => push('/native-chat-settings')
    },
    {
      id: 'browser',
      label: t('settings.menuItems.browser', 'Browser'),
      icon: Globe,
      onPress: () => push('/browser-settings')
    },
    {
      id: 'voice',
      label: t('settings.menuItems.voice', 'Voice'),
      icon: Mic,
      onPress: () => push('/voice-settings')
    },
    {
      id: 'notifications',
      label: t('settings.menuItems.notifications', 'Notifications'),
      icon: Bell,
      onPress: () => push('/notifications')
    },
    {
      id: 'troubleshoot',
      label: t('settings.menuItems.troubleshooting', 'Troubleshooting'),
      icon: Wrench,
      onPress: () => push('/troubleshoot')
    },
    {
      id: 'about',
      label: t('settings.menuItems.about', 'About'),
      icon: Info,
      onPress: () => push('/about')
    }
  ]
}
