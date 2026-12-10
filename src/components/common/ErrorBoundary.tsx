import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-8 text-center">
          <AlertTriangle className="h-10 w-10 text-accent2" aria-hidden />
          <h2 className="text-xl font-semibold">Something went wrong</h2>
          <p className="max-w-md text-sm text-muted">
            An unexpected error occurred. Refresh the page to continue exploring.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Refresh
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
