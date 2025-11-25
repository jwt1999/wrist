declare global {
  interface Window {
    showBluetoothPopup: (name?: string, status?: string) => void
  }
}

export {}
