import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  /* Thay thế cho @layer base của Tailwind */
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    
    background: linear-gradient(to bottom right, #020617, #0f172a);
    
    color: #e2e8f0;
    
    min-height: 100vh;
  }

  /* Thay thế cho @layer utilities (Custom Scrollbar) */
  * {
    /* Áp dụng custom scrollbar cho toàn bộ trang hoặc class cụ thể */
    &::-webkit-scrollbar {
      width: 8px; /* w-2 */
    }

    &::-webkit-scrollbar-track {
      background: #0f172a; /* slate-900 */
      border-radius: 8px;
    }

    &::-webkit-scrollbar-thumb {
      background: #475569; /* slate-600 */
      border-radius: 8px;
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #64748b; /* slate-500 */
    }
  }

  h1 {
    font-size: 2.5rem;
    margin-bottom: 8px;
    background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;