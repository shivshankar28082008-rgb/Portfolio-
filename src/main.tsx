import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

class PortfolioErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render failed:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-[#08090D] px-6 py-20 text-[#F5F6FA]">
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#12141C] p-8 shadow-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E50914]">T Series · Portfolio</p>
            <h1 className="mt-4 text-3xl font-extrabold">Portfolio encountered a loading error.</h1>
            <p className="mt-3 text-sm leading-7 text-[#B8BFD1]">
              The page has caught a script error instead of showing a blank screen. Reload the page to try again.
            </p>
            <pre className="mt-5 overflow-auto rounded-lg bg-black/40 p-4 text-xs text-[#FF9A9F]">{this.state.error.message}</pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-bold text-black"
            >
              Reload portfolio
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortfolioErrorBoundary>
      <App />
    </PortfolioErrorBoundary>
  </StrictMode>
);
