import { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFF8F7] text-[#271816] p-6">
          <div className="max-w-md w-full bg-white border border-[#E4BEBA] rounded-lg p-6 text-center space-y-4">
            <h1 className="text-lg font-bold text-[#A20513]">เกิดข้อผิดพลาดในการแสดงผล</h1>
            <p className="text-sm text-[#5B403D]">
              กรุณารีเฟรชหน้าเว็บหรือล้างข้อมูลแคชเพื่อเริ่มต้นใหม่
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.clear();
                } catch {
                  // ignore
                }
                window.location.reload();
              }}
              className="px-4 py-2 rounded-md bg-[#A20513] text-white text-sm font-semibold cursor-pointer"
            >
              โหลดหน้าใหม่
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
