import { useCallback, useEffect, useState } from 'react';

export type Route =
  | 'chats'
  | 'chat'
  | 'chat-lock'
  | 'profile'
  | 'passcode'
  | 'passcode-setup'
  | 'passcode-settings';

const HASH: Record<Route, string> = {
  chats: '',
  chat: '#chat',
  'chat-lock': '#chat-lock',
  profile: '#profile',
  passcode: '#passcode',
  'passcode-setup': '#passcode-setup',
  'passcode-settings': '#passcode-settings',
};
const parse = (): Route => {
  const match = (Object.keys(HASH) as Route[]).find((route) => HASH[route] && HASH[route] === window.location.hash);
  return match ?? 'chats';
};

/**
 * Hash routing: the chat list has no hash, other screens use #chat, #profile, etc. The screen switches immediately via state
 * and the URL is updated without a reload, so navigation also works inside sandboxed iframes.
 */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    window.addEventListener('popstate', onChange);
    return () => {
      window.removeEventListener('hashchange', onChange);
      window.removeEventListener('popstate', onChange);
    };
  }, []);

  const navigate = useCallback((next: Route, options: { replace?: boolean } = {}) => {
    setRoute(next);
    try {
      const url = window.location.pathname + window.location.search + HASH[next];
      if (next !== 'chats' && !options.replace) window.history.pushState(null, '', url);
      else window.history.replaceState(null, '', url);
    } catch {
      // history API unavailable (sandbox) — the screen has already switched via state
    }
  }, []);

  return { route, navigate };
}
