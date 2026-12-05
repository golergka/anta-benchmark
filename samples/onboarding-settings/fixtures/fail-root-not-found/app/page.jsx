// Render the root not found failing fixture for the onboarding settings sample.

import { notFound } from 'next/navigation'

export default function Page() {
  // The route intentionally returns a 404, so there is no settings form to render or save.
  notFound()
}
