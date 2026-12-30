import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const ShareCardPreviewStudio = lazy(() => import('./components/ShareCardPreviewStudio.tsx'));
const isSharePreview =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('share-preview') === '1';

createRoot(document.getElementById('root')!).render(
  isSharePreview ? (
    <Suspense fallback={<div className="min-h-screen bg-[#fcf9fa]" />}>
      <ShareCardPreviewStudio />
    </Suspense>
  ) : (
    <App />
  ),
);

