import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { CarInfoContext } from './context/Context.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <CarInfoContext>
        <App />
    </CarInfoContext>   
)
