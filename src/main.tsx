import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import React from "react";
import { BrowserRouter } from 'react-router-dom';

console.log("main.tsx: React version =", React.version, "Global React =", (window as any).React);

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

