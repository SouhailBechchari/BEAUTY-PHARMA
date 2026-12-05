let locks = 0

export function lockBody() {
  if (typeof document === "undefined") return
  locks += 1
  if (locks === 1) {
    document.body.style.overflow = "hidden"
  }
}

export function unlockBody() {
  if (typeof document === "undefined") return
  locks = Math.max(0, locks - 1)
  if (locks === 0) {
    document.body.style.overflow = ""
  }
}
