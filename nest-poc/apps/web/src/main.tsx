import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './features/auth/AuthContext'

const themeStorageKey = 'churchos-theme';
const rootElement = document.documentElement;
const storedTheme = window.localStorage.getItem(themeStorageKey);
const initialTheme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'dark';

rootElement.classList.toggle('dark', initialTheme === 'dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
