import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

/* ✅ IMPORT CSS PROPERLY */
import "./assets/css/style.css";
import "./assets/css/responsive.css";

// ✅ jQuery MUST come first
import jQuery from 'jquery'
window.$ = window.jQuery = jQuery

// ✅ Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

// ✅ Bootstrap JS (needs jQuery on window)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)