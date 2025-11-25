// stores/tab.ts
import { defineStore } from 'pinia'

export const useTabStore = defineStore('tab', {
  state: () => ({
    current: 0
  }),
  actions: {
    setCurrent(index: number) {
      this.current = index
    }
  }
})
