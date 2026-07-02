import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router";
import { GoogleOAuthProvider } from '@react-oauth/google';
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
 <GoogleOAuthProvider clientId="820387932227-rt8k8ti67vep1eqfb8ia2oissl144ao5.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
  </BrowserRouter>,
  </StrictMode>,
)
