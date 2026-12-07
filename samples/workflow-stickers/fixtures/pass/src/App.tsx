// Render both sticker variants and enable one-shot keyboard replay.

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
        {/* These public options play once and expose the animation as a keyboard button. */}
        <StickerPassedAnimated
          label="Replay success"
          size={96}
          playOnce
          replayOnClick
        />
      </Card>
    </main>
  )
}
