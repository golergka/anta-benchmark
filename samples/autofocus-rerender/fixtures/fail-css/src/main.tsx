// Render the css failing fixture for the autofocus rerender sample.

import { createRoot } from 'react-dom/client'
// The private reset stylesheet cannot resolve, so the app never renders the editor.
import '@antadesign/anta/dist/reset.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
