import { useState } from "react";

function useSessionStorage<T>(key: string, initialValue: T, parseFn?: (value: unknown) => T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = sessionStorage.getItem(key);
    if (!item) return initialValue;

    try {
      const parsed = JSON.parse(item);
      return parseFn ? parseFn(parsed) : parsed;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    setStoredValue(value);
    sessionStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue] as const;
}

export default useSessionStorage;
