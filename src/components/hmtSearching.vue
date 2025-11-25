<template>
  <view class="ripple-wrapper" v-if="show">
    <view
      v-for="n in 3"
      :key="n"
      class="ripple-circle"
      :style="{ animationDelay: (n - 1) * 0.3 + 's' }"
    ></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const show = ref(true) // 控制显示/隐藏
</script>

<style scoped>
.ripple-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.ripple-circle {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2rpx solid gray; /* 波纹颜色，可自定义 */
  border-radius: 50%;
  opacity: 0;
  animation: ripple 1.5s infinite ease-out;
}

@keyframes ripple {
  0% {
    transform: scale(0.3);
    opacity: 0.6;
  }
  70% {
    transform: scale(1.2);
    opacity: 0;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}
</style>
