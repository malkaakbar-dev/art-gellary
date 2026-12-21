import { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#050205] px-6 text-center text-[#f6eef0]">
          <h1 className="font-display text-4xl font-black uppercase tracking-wide text-[#f5e6c8]">
            ART WORLD
          </h1>
          <p className="mt-4 max-w-md text-sm text-[#a58b91]">
            Display initialization encountered a graphics limitation. Reload to reopen the gallery.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full border border-[#ff2a6d] bg-[#800020] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6eef0]"
          >
            Reload Gallery
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
