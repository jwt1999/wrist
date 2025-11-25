<template>
  <!-- 遮罩层 -->
  <view v-if="popupStore.show" class="mask">
    <!-- 弹出内容 -->
    <view class="popup" @click.stop>
      <hmtSearching class="search"></hmtSearching>
      <text>搜索中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, defineExpose } from 'vue'
import { usePopupStore } from '@/stores/modules/popup'

const popupStore = usePopupStore()
const show = ref(false)
const open = () => (show.value = true)
const close = () => (show.value = false)

defineExpose({ open, close })
</script>

<style scoped>
.mask {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 9999; /* 弹窗 z-index 必须大于 tabBar */
}

/* 弹框主体 */
.popup {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    height: 800rpx;
  width: 100%;
  background: #fff;
  border-radius: 60rpx 60rpx 60rpx 60rpx;
  animation: slide-up 0.3s ease-out;
    z-index: 10000; /* 弹窗 z-index 必须大于 tabBar */
    margin: 0 20rpx 40rpx 20rpx;

}

.search {
  width: 375rpx;
  height: 375rpx;
  margin-bottom: 20rpx;
}

/* 弹出动画 */
@keyframes slide-up {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}


</style>
