import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { SdThemeProvider } from '@/components/sd_theme-provider';
import { Toaster } from 'sonner';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SdThemeProvider>
      <App />
      <Toaster theme="system" position="bottom-right" className="sd-toaster" />
    </SdThemeProvider>
  </StrictMode>,
);
