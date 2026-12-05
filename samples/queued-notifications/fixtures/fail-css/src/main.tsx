// Render the css failing fixture for the queued notifications sample.

import { createRoot } from 'react-dom/client'
// Private style imports prevent the settings form from rendering, so no independent notice can appear.
import '@antadesign/anta/dist/reset.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
