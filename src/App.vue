<template>
  <hmtBluetoothModel/>
\</template>
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { getCurrentInstance, onMounted } from 'vue'
import { usePopupStore } from '@/stores/modules/popup'

const popupStore = usePopupStore()
const bluetoothPopup = ref<any>(null)

const openPopup = (deviceName: string) => {
  console.log('打开弹窗，设备名:', deviceName)
  bluetoothPopup.value.open()
}

const closePopup = () => {
  bluetoothPopup.value.close()
}
import { nextTick } from 'vue'

onShow(() => {
  console.log('App Show')
  // setTimeout(() => {
  //     popupStore.open({
  //       title: '延时弹窗',
  //       content: '你已经进入App一分钟了'
  //     })
  //   }, 60 * 1000)
})
onLaunch(() => {
    console.log('App Launch')

  const hasSeen = uni.getStorageSync('hasSeenOnboarding')
  console.log('hasSeen', hasSeen)
  if (!hasSeen) {
    uni.switchTab({url:'/pages/index/index'})
    uni.setStorageSync('hasSeenOnboarding', true)
  } else {
    // uni.navigateTo({url:'/pages/login/login'})

  }
  console.log('App Launch')
})

onHide(() => {
  console.log('App Hide')
})
</script>
<style>
@import '@/static/iconfont/iconfont.css';
</style>
