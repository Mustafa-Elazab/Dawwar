import * as React from 'react';
import { LoadingSpinner } from '@modules/components';

/**
 * Lazy load a component with loading fallback
 */
export function lazyLoad<T extends React.ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
) {
  return React.lazy(() => importFunc());
}

/**
 * Lazy load wrapper with Suspense boundary
 */
export function withLazyLoad<T extends React.ComponentType<any>>(
  Component: React.LazyExoticComponent<T>,
  Fallback?: React.ComponentType,
) {
  return (props: React.ComponentProps<T>) => (
    <React.Suspense fallback={Fallback ? <Fallback /> : <LoadingSpinner />}>
      <Component {...props} />
    </React.Suspense>
  );
}


