import { useMemo } from 'react';
import { UserRole } from '../lib/types';

export function useAuth() {
  // TODO: wire into Firebase auth + custom claims.
  const role = (import.meta.env.VITE_DEMO_ROLE as UserRole | undefined) ?? 'customer';

  return useMemo(
    () => ({
      loading: false,
      user: {
        uid: 'demo-user',
        role,
      },
    }),
    [role],
  );
}
