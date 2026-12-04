import { useRef, useState } from 'react';
import { usePasscodeInput } from '@/hooks/usePasscodeInput';

type Step = 'enter' | 'confirm';

/**
 * Two-step passcode setup: enter → re-enter.
 * On a match `onComplete(code)` fires automatically; on a mismatch the dots shake and setup restarts.
 */
export function usePasscodeSetup(onComplete: (code: string) => void) {
  const [step, setStep] = useState<Step>('enter');
  const firstCode = useRef('');

  const input = usePasscodeInput((code, { reset, fail }) => {
    if (step === 'enter') {
      firstCode.current = code;
      setStep('confirm');
      reset();
    } else if (code === firstCode.current) {
      onComplete(code);
    } else {
      firstCode.current = '';
      setStep('enter');
      fail();
    }
  });

  return { step, ...input };
}
