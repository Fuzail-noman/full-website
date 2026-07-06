import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router";
import { GoogleOAuthProvider } from '@react-oauth/google';
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
 <GoogleOAuthProvider clientId="820387932227-pvel7nhc2ds4lpbk3q2g8qfob19c489k.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
  </BrowserRouter>,
  </StrictMode>,
)
