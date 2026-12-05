// Mount the existing Account app in the browser.

import { h, render } from 'preact'
import { App } from './App'
render(h(App, {}), document.getElementById('root')!)
