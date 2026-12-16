import { Component, type ReactNode } from 'react';

// Keep an optional, failed chunk from unmounting the user's workspace and inputs.
export default class PresentationBoundary extends Component<
  { children: ReactNode; onExit: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <main className="presentation-loading" role="alert" aria-label="Presentation unavailable">
          <h1>Presentation could not load</h1>
          <p>
            Your workspace remains open underneath. Return to continue with your research; no AI or
            external research requests were started.
          </p>
          <button className="button button-secondary" onClick={this.props.onExit}>
            Return to workspace
          </button>
        </main>
      );
    return this.props.children;
  }
}
