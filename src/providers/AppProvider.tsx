import { PropsWithChildren, useEffect } from 'react';
import { QueryProvider } from './QueryProvider';
import { useAuthStore } from '@/src/store/authStore';

function AuthBootstrap({ children }: PropsWithChildren) {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return <>{children}</>;
}

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <QueryProvider>
      <AuthBootstrap>{children}</AuthBootstrap>
    </QueryProvider>
  );
}
