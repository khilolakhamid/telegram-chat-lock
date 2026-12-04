import { useEffect, useState, type ReactNode } from 'react';
import { DeviceFrame } from '@/components/DeviceFrame/DeviceFrame';
import { PageTransition } from '@/components/PageTransition/PageTransition';
import { initialMessages, peer } from '@/data/chat';
import { useChat } from '@/hooks/useChat';
import { useHashRoute, type Route } from '@/hooks/useHashRoute';
import { ChatListPage } from '@/pages/ChatListPage/ChatListPage';
import { ChatLockPage } from '@/pages/ChatLockPage/ChatLockPage';
import { ChatPage } from '@/pages/ChatPage/ChatPage';
import { PasscodePage } from '@/pages/PasscodePage/PasscodePage';
import { PasscodeSettingsPage } from '@/pages/PasscodeSettingsPage/PasscodeSettingsPage';
import { PasscodeSetupPage } from '@/pages/PasscodeSetupPage/PasscodeSetupPage';
import { ProfilePage } from '@/pages/ProfilePage/ProfilePage';
import type { DocumentMessage } from '@/types/chat';

/** Depth of each screen in the navigation stack: deeper → push, shallower → pop, same level → fade */
const ROUTE_DEPTH: Record<Route, number> = {
  chats: 0,
  chat: 1,
  'chat-lock': 1,
  profile: 2,
  passcode: 3,
  'passcode-settings': 3,
  'passcode-setup': 4,
};

export default function App() {
  const { messages, sendText } = useChat(initialMessages);
  const { route, navigate } = useHashRoute();
  /** Chat passcode set on the Chat Passcode screen (demo: kept in memory only) */
  const [passcode, setPasscode] = useState<string | null>(null);
  /** Whether the protected chat has been unlocked since the user left the chat list */
  const [unlocked, setUnlocked] = useState(false);
  const locked = passcode !== null && !unlocked;
  const files = messages.filter((m): m is DocumentMessage => m.kind === 'document');

  // Leaving to the chat list locks the chat again.
  useEffect(() => {
    if (route === 'chats') setUnlocked(false);
  }, [route]);

  const lockScreen = passcode !== null && (
    <ChatLockPage
      passcode={passcode}
      onUnlock={() => {
        setUnlocked(true);
        navigate('chat', { replace: true });
      }}
      onBack={() => navigate('chats')}
    />
  );

  let screen: ReactNode;
  switch (route) {
    case 'chat':
    case 'chat-lock':
      // Every way into the chat (including history navigation) goes through the lock screen.
      screen = locked ? (
        lockScreen
      ) : (
        <ChatPage
          messages={messages}
          onSend={sendText}
          onOpenProfile={() => navigate('profile')}
          onBack={() => navigate('chats')}
        />
      );
      break;
    case 'profile':
      screen = locked ? (
        lockScreen
      ) : (
        <ProfilePage
          peer={peer}
          files={files}
          onBack={() => navigate('chat')}
          onMenuSelect={(id) => id === 'passcode' && navigate(passcode ? 'passcode-settings' : 'passcode')}
        />
      );
      break;
    case 'passcode':
      screen = <PasscodePage onBack={() => navigate('profile')} onTurnOn={() => navigate('passcode-setup')} />;
      break;
    case 'passcode-setup':
      screen = (
        <PasscodeSetupPage
          onBack={() => navigate(passcode ? 'passcode-settings' : 'passcode', { replace: true })}
          onComplete={(code) => {
            setPasscode(code);
            setUnlocked(true);
            navigate('passcode-settings', { replace: true });
          }}
        />
      );
      break;
    case 'passcode-settings':
      screen = (
        <PasscodeSettingsPage
          onBack={() => navigate('chats')}
          onTurnOff={() => {
            setPasscode(null);
            navigate('passcode', { replace: true });
          }}
          onChange={() => navigate('passcode-setup')}
        />
      );
      break;
    default:
      screen = (
        <ChatListPage
          peer={peer}
          lastMessage={messages.at(-1)}
          onOpenChat={() => navigate(locked ? 'chat-lock' : 'chat')}
          locked={passcode !== null}
        />
      );
  }

  return (
    <DeviceFrame>
      <PageTransition pageKey={route} depth={ROUTE_DEPTH[route]}>
        {screen}
      </PageTransition>
    </DeviceFrame>
  );
}
