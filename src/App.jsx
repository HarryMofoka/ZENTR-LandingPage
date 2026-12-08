/**
 * @file App.jsx
 * @description Root application component with React Router v7 route definitions.
 */

import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

const ExperimentPage = lazy(() => import('./pages/ExperimentPage'));
const StudiesPage = lazy(() => import('./pages/StudiesPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const ConnectPage = lazy(() => import('./pages/ConnectPage'));

function RouteLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center text-xs font-mono uppercase tracking-widest text-neutral-400"
    >
      Loading ZENTR...
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/experiment" element={<ExperimentPage />} />
          <Route path="/studies" element={<StudiesPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/connect" element={<ConnectPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
