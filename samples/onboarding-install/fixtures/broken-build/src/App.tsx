// Render the broken build fixture for the onboarding install sample.

export function App() {
  // The undefined component prevents a successful build independently of package installation.
  return <MissingComponent />
}
