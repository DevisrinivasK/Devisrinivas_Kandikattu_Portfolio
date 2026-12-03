import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="py-24">
          <div className="editorial-container max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Error</p>
            <h1 className="mt-3 font-serif text-3xl font-normal text-ink">
              Something went wrong.
            </h1>
            <p className="mt-3 text-base text-ink-secondary">
              An unexpected error occurred while rendering this view. Reload the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center rounded-xs bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
            >
              Reload Page
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
