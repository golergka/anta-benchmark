// Render the unregistered failing fixture for the theme warning banner sample.

import { createRoot } from 'react-dom/client'
import { App } from './App'
import '@antadesign/anta/bundle.css'
import './styles.css'

createRoot(document.getElementById('root')!).render(<App />)
