// Simulate an upload that fails once and succeeds on retry.
let attempts = 0
export function upload(onTransfer: (percent: number) => void): Promise<void> {
  attempts++
  const attempt = attempts
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      onTransfer(40)
      setTimeout(() => {
        onTransfer(80)
        setTimeout(
          () =>
            attempt === 1 ? reject(new Error('Upload failed')) : resolve(),
          600,
        )
      }, 600)
    }, 600)
  })
}
