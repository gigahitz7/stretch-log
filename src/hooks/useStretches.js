import { useCallback } from 'react';
import { getStretch, listMyStretches, listStretches } from '../lib/stretches.js';
import { useAsync } from './useAsync.js';

export function useStretches() {
  return useAsync(listStretches);
}

export function useMyStretches(userId) {
  return useAsync(useCallback(() => listMyStretches(userId), [userId]));
}

export function useStretch(id) {
  return useAsync(useCallback(() => getStretch(id), [id]));
}
