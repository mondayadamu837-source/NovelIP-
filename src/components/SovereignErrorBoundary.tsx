import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RefreshCw, AlertTriangle, Eye, ChevronRight, HelpCircle, FileText } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showDiagnostics: boolean;
}

export default class SovereignErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    showDiagnostics: false
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Sovereign Error Boundary caught spiritual disharmony:", error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReforgeArray = () => {
    if (this.props.onReset) {
      this.props.onReset();
    }
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDiagnostics: false
    });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div 
          id="sovereign_error_shield" 
          className="p-6 sm:p-8 bg-zinc-950/95 border-2 border-red-500/30 rounded-2xl shadow-2xl relative overflow-hidden my-4 max-w-2xl mx-auto select-text"
        >
          {/* Spiritual Deflection Background runes */}
          <div className="absolute top-0 right-0 bg-red-500/5 px-4 py-1.5 rounded-bl text-[8px] font-mono text-red-400 uppercase tracking-widest border-l border-b border-red-500/10">
            Array Fracture Shield
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 shrink-0">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-white">
                  {this.props.fallbackTitle || "Spiritual Seal Fractured"}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  A sudden disruption in the flow of spiritual Qi has caused a component collision. The Sovereign Shield has localized the anomaly to protect your active draft scroll from erasure.
                </p>
              </div>
            </div>

            {/* Error Message Snippet */}
            <div className="p-3 bg-red-950/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-xs text-red-300 font-mono">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
              <span className="truncate"><strong>Exception:</strong> {this.state.error?.message || "Unknown celestial anomaly"}</span>
            </div>

            {/* Diagnostics Accordion */}
            <div className="space-y-2">
              <button
                onClick={() => this.setState({ showDiagnostics: !this.state.showDiagnostics })}
                className="text-[10px] font-mono text-[var(--text-muted)] hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ChevronRight className={`w-3 h-3 transition-transform ${this.state.showDiagnostics ? 'rotate-90' : 'rotate-0'}`} />
                {this.state.showDiagnostics ? "Hide Anomaly Diagnostics" : "Reveal Anomaly Diagnostics"}
              </button>

              {this.state.showDiagnostics && (
                <div className="space-y-2">
                  <div className="p-3 bg-black/80 rounded-xl font-mono text-[9px] text-zinc-400 leading-relaxed max-h-40 overflow-y-auto border border-zinc-900 select-text">
                    <p className="font-bold text-red-400 mb-1">Stack Trace:</p>
                    {this.state.error?.stack || "No trace found in the mortal planes."}
                    {this.state.errorInfo && (
                      <p className="mt-2 text-zinc-500">
                        <strong>Component Stack:</strong> {this.state.errorInfo.componentStack}
                      </p>
                    )}
                  </div>
                  <span className="text-[8px] text-zinc-600 font-mono block">
                    No private author data or secrets have been leaked during this event.
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={this.handleReforgeArray}
                className="flex-1 py-2.5 bg-gradient-to-r from-red-600/20 to-red-600/40 hover:from-red-600/30 hover:to-red-600/50 text-red-200 border border-red-500/40 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4 text-red-400" />
                Reforge local Array (Retry)
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 rounded-xl text-xs font-bold uppercase cursor-pointer"
              >
                Re-align Whole Domain (Reload Page)
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
