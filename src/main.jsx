import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './QRCode.css'
// import App from './App.jsx'
import {QRCode}from "./QRCode";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
<QRCode/>
  </StrictMode>,
)
