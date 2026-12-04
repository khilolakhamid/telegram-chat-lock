import { useCallback, useEffect, useRef, useState } from 'react';

export const PASSCODE_LENGTH = 6;

/** Delay before a complete code is handled, so the last filled dot is visible */
const SUBMIT_DELAY_MS = 150;
const SHAKE_DURATION_MS = 450;

interface PasscodeInputActions {
  /** Clear the input */
  reset: () => void;
  /** Clear the input and play the “shake” animation */
  fail: () => void;
}

/**
 * State of a fixed-length passcode entry. Once all digits are typed,
 * `onComplete` is called with the code; it decides whether to reset or fail.
 * Key presses are ignored while a complete code is being handled.
 */
export function usePasscodeInput(onComplete: (code: string, actions: PasscodeInputActions) => void) {
  const [value, setValue] = useState('');
  const [shake, setShake] = useState(false);
  const busy = useRef(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  const append = useCallback((digit: string) => {
    if (busy.current) return;
    setValue((prev) => (prev.length < PASSCODE_LENGTH ? prev + digit : prev));
  }, []);

  const remove = useCallback(() => {
    if (busy.current) return;
    setValue((prev) => prev.slice(0, -1));
  }, []);

  useEffect(() => {
    if (value.length < PASSCODE_LENGTH) return;
    busy.current = true;
    const timer = window.setTimeout(() => {
      busy.current = false;
      onCompleteRef.current(value, {
        reset: () => setValue(''),
        fail: () => {
          setValue('');
          setShake(true);
        },
      });
    }, SUBMIT_DELAY_MS);
    return () => {
      busy.current = false;
      window.clearTimeout(timer);
    };
  }, [value]);

  useEffect(() => {
    if (!shake) return;
    const timer = window.setTimeout(() => setShake(false), SHAKE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [shake]);

  return { filled: value.length, shake, append, remove };
}
