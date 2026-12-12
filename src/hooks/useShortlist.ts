import { useEffect, useState } from 'react';

const KEY = 'velora_shortlist_v1';

const read = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

// One shared list for every card, the full-screen view and the bottom bar (kept in this browser).
let codes: string[] = typeof window !== 'undefined' ? read() : [];
const listeners = new Set<(c: string[]) => void>();

const save = (next: string[]) => {
  codes = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: still works for this visit */
  }
  listeners.forEach((l) => l(next));
};

/** The visitor's ❤️ shortlist of design codes, in the order they were added. */
export const useShortlist = () => {
  const [list, setList] = useState(codes);
  useEffect(() => {
    listeners.add(setList);
    setList(codes);
    return () => {
      listeners.delete(setList);
    };
  }, []);
  return {
    list,
    has: (code: string) => list.includes(code),
    toggle: (code: string) => save(codes.includes(code) ? codes.filter((c) => c !== code) : [...codes, code]),
    clear: () => save([]),
  };
};
