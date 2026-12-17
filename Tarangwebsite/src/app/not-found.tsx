import React from 'react';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import NotFoundScene from './NotFoundScene';

export default function NotFound() {
  return (
    <ErrorBoundary sectionName="NotFoundScene">
      <NotFoundScene />
    </ErrorBoundary>
  );
}
