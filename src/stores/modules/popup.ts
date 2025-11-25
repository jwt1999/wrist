// stores/popup.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

interface PopupOptions {
  title?: string
  content?: string
  onConfirm?: () => void
  onCancel?: () => void
}

export const usePopupStore = defineStore('popup', () => {
  const show = ref(false)
  const options = ref<PopupOptions>({})

  const open = (opts: PopupOptions = {}) => {
    options.value = opts
    show.value = true
  }

  const close = () => {
    show.value = false
    options.value = {}
  }

  const confirm = () => {
    options.value.onConfirm?.()
    close()
  }

  const cancel = () => {
    options.value.onCancel?.()
    close()
  }

  return { show, options, open, close, confirm, cancel }
})
