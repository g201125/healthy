import { createRoot } from 'react-dom/client'
import Wrapper from './components/layout/wrapper/wrapper.jsx'
import './shared/styles/index.css'

import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/home.jsx'
import About from './pages/about..jsx'
import MyRoutes from './routes/my-routes.jsx'

createRoot(document.getElementById('root')).render(<MyRoutes />)
