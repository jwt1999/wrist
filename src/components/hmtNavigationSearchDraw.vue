<template>
  <view
    class="drawer"
    :style="{ height: drawerHeight + 'px'}"
    @touchstart="onTouchStart"
    @touchmove="onTouchMove"
    @touchend="onTouchEnd"
    catchtouchmove
  >
  <view @tap="closeDrawer" style="position: absolute;right:30rpx;top:30rpx;z-index:10003;"><text style="font-weight: bold;" class="iconfont icon-chacha"></text></view>
    <!-- 手柄 -->
    <view class="drawer-handle"></view>

    <!-- 可滚动内容区域 -->
    <scroll-view class="drawer-content" scroll-y>
      <slot />
    </scroll-view>

    <!-- 固定底部按钮 -->
    
  </view>
  <view class="drawer-footer">
      <view class="drawer-btn" @tap="onConfirm">路线</view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  minHeight: { type: Number, default: 100 },
  midHeight: { type: Number, default: 300 },
  maxHeight: { type: Number, default: uni.getSystemInfoSync().windowHeight - 100 },
})

const drawerHeight = ref(props.minHeight)
const startY = ref(0)
const startHeight = ref(props.minHeight)

const closeDrawer = () => {
  emit('closePoint')
  drawerHeight.value = props.minHeight
}
const onTouchStart = (e: any) => {
  startY.value = e.touches[0].clientY
  startHeight.value = drawerHeight.value
}

const onTouchMove = (e: any) => {
  const deltaY = e.touches[0].clientY - startY.value
  const newHeight = startHeight.value - deltaY
  if (newHeight >= props.minHeight && newHeight <= props.maxHeight) {
    drawerHeight.value = newHeight
  }
}

const onTouchEnd = () => {
  const distances = [props.minHeight, props.midHeight, props.maxHeight]
  let closest = distances[0]
  let minDiff = Math.abs(drawerHeight.value - distances[0])
  for (let i = 1; i < distances.length; i++) {
    const diff = Math.abs(drawerHeight.value - distances[i])
    if (diff < minDiff) {
      closest = distances[i]
      minDiff = diff
      
    }
  }
  drawerHeight.value = closest
}
const emit = defineEmits(['confirm','closePoint'])

const onConfirm = () => {
  emit('confirm')
}
</script>

<style scoped>
.drawer {
  position: fixed;
  bottom: 270rpx;
  left: 0;
  width: 100%;
  background: #fff;
  border-top-left-radius: 48rpx;
  border-top-right-radius: 48rpx;
  box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.15);
  z-index: 10000;
  border-bottom: 2px solid #eee;
}

.drawer-handle {
  width: 80rpx;
  height: 8rpx;
  background: #ccc;
  border-radius: 4rpx;
  margin: 16rpx auto;
}

.drawer-content {
  padding: 4rpx;
}

.drawer-footer {
  position: fixed;
  bottom:150rpx;
  width: 100%;
  height: 120rpx;
  background: #fff;
  z-index: 10001;
  display: flex;
  align-items: center;
  
}

.drawer-btn {
    position: absolute;
    width:240rpx;
  background-color: black;
  color: #fff;
  text-align: center;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  right: 48rpx;
}
</style>
