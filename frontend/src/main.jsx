import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));
const App = lazy(() => import('./App.jsx'));

const isCheckoutRoute =
  typeof window !== 'undefined' &&
  (window.location.pathname === '/checkout' || window.location.pathname === '/p/checkout');

const RouteFallback = () => (
  <div className={isCheckoutRoute ? 'flex items-center justify-center min-h-[260px] bg-white text-slate-500 p-4' : 'flex items-center justify-center min-h-screen bg-[#090d16] text-slate-100 p-4'}>
    <div className="text-center">
      <div className="w-7 h-7 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
      <p className="text-xs">{isCheckoutRoute ? 'Loading order form...' : 'Loading portal...'}</p>
    </div>
  </div>
);

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled React Error:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
    window.location.href = window.location.origin + window.location.pathname;
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090d16] text-slate-100 flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4 glass p-8 rounded-2xl border-slate-800 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto text-xl font-bold border border-amber-500/30">
              ⚠️
            </div>
            <h2 className="text-lg font-bold text-slate-100">Portal Display Notice</h2>
            <p className="text-xs text-slate-400">
              Session state was updated. Please reset session memory to view your dashboard.
            </p>
            <button
              onClick={this.handleReset}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-colors"
            >
              Reset Session & Reload Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        {isCheckoutRoute ? <CheckoutPage /> : <App />}
      </Suspense>
    </ErrorBoundary>
  </React.StrictMode>,
);
