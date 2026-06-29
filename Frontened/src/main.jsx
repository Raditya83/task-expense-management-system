import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";

import './index.css'
import ReactDOM from "react-dom/client";

import  App from'./App'
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <App />
  </BrowserRouter>
  
)
