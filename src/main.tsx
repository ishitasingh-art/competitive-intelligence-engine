import { Component, StrictMode } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './fieldnote.css';
import './intelligence-lab.css';
import './strategic-stories.css';

class ApplicationBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('MarketLens demo could not render', error, info.componentStack);
  }
  render() {
    if (this.state.failed)
      return (
        <main className="fatal-state" role="alert">
          <h1>The demo encountered a problem</h1>
          <p>No research or API calls were started. Reload to return to the synthetic workspace.</p>
          <button className="button button-primary" onClick={() => window.location.reload()}>
            Reload workspace
          </button>
        </main>
      );
    return this.props.children;
  }
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApplicationBoundary>
      <App />
    </ApplicationBoundary>
  </StrictMode>,
);
