import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer(initialSeconds, onExpire, autoStart = false) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [timerId, setTimerId] = useState(0);
  const intervalRef = useRef(null);
  const onExpireRef = useRef(onExpire);

  onExpireRef.current = onExpire;

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isRunning) {
      clear();
      return;
    }

    clear();
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clear();
          setIsRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clear;
  }, [isRunning, timerId, clear]);

  const start = useCallback((secs) => {
    setSeconds(secs ?? initialSeconds);
    setIsRunning(true);
    setTimerId((prev) => prev + 1);
  }, [initialSeconds]);

  const pause = useCallback(() => {
    setIsRunning(false);
    clear();
  }, [clear]);

  const reset = useCallback((secs) => {
    setSeconds(secs ?? initialSeconds);
    setIsRunning(false);
    setTimerId((prev) => prev + 1);
    clear();
  }, [initialSeconds, clear]);

  return { seconds, isRunning, start, pause, reset };
}
