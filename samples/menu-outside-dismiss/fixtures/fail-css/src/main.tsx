// Render the css failing fixture for the menu outside dismiss sample.

import { createRoot } from 'react-dom/client'
// The private stylesheet import fails resolution, preventing the menu from rendering.
import '@antadesign/anta/dist/reset.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
