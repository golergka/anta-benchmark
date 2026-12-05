// Render the failing fixture for the initials avatar sample.

export function App() {
  return (
    /* This SVG reproduces the initials and circle without using Anta Avatar. */
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      role="img"
      aria-label="Jamie Doe"
    >
      <circle cx="19" cy="19" r="19" fill="#1c293c" />
      <text
        x="19"
        y="19"
        dominantBaseline="central"
        textAnchor="middle"
        fill="#fff"
      >
        JD
      </text>
    </svg>
  )
}
