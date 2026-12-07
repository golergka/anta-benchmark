// Keep both illustrations but omit the one-shot and replay options.

import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { StickerCoding, StickerPassedAnimated } from '@antadesign/stickers'
import '@antadesign/stickers/elements'

export function App() {
  return (
    <main>
      <Card header="Workflow status">
        <p>Your workflow is ready.</p>
        <StickerCoding label="Coding" size={96} />
        {/* Default animation loops and cannot be replayed from the keyboard. */}
        <StickerPassedAnimated label="Replay success" size={96} />
      </Card>
    </main>
  )
}
