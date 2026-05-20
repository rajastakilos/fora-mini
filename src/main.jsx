import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AdvisorProvider } from "./store/advisorContext";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
        <AdvisorProvider>
          <App />
        </AdvisorProvider>
      </BrowserRouter>
  </StrictMode>,
)

// Master questions
// 1. main vs. App
