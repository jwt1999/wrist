<template>
  <view class="route-selector" :style="{ paddingTop: safeAreaInsets?.top + safeAreaInsets.height + 'px', height: 'calc(100vh - 150rpx-'+safeAreaInsets?.top+'px-'+ safeAreaInsets.height+'px)'
 }">
    <!-- 顶部起点终点输入 -->
    <view class="input-container">
      <view class="input-container-sub">
        <view style="flex: 2">
          <img style="width: 42rpx; height: 42rpx" src="@/static/return.png" />
        </view>
        <view class="input-wrapper">
          <view class="input-item-starter">
            <view class="circle"></view>

            <input v-model="start" class="route-input" placeholder="请输入起点" />
          </view>

          <view class="input-item-end">
            <view class="circle"></view>

            <input v-model="end" class="route-input" placeholder="请输入终点" />
          </view>
        </view>
        <view class="input-button"></view>
      </view>
      <view class="method-wrapper">
        <view class="motor-button" @tap="motorRoute" :class="{ active: activeMode === 'motor' }"
          >摩托车
              <view class="bg" :style="{ width: activeMode === 'motor' ? '100%' : '0' }"></view>

          </view
        >
        <view class="cycle-button" :class="{ active: activeMode === 'cycle' }" @tap="cycleRoute"
          >自行车</view
        >
      </view>
    </view>

    <!-- 底部路线方案 -->
    <view class="routes-container">
      <view class="routes-wrapper">
        <view class="routes-swipe">
          <view
            v-for="(route, index) in (routes || [])"
            :key="index"
            class="route-item"
            :class="{ active: index === activeIndex }"
            @click="setActive(index)"
          >
            <text class="route-title">{{ route.duration }}</text>
            <text class="route-desc">{{ route.distance }}</text>


          </view>
          <view
            class="active-bg"
            :style="{
              width: `${routeWidth}px`,
              transform: `translateX(${activeIndex * routeWidth}px)`,
            }"
          ></view>
        </view>
      </view>
      <view class="start-button-wrapper"><button>开始导航</button></view>
      <!-- 白块滑动效果 -->
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps({
  routes: {
    type: Array as () => { name: string; distance: string ;tags:string[];duration:number}[],
    default: () => [],
  },
})

// 监听 props 变化

const emit = defineEmits(['routes','change', 'motorRoute', 'cycleRoute'])
const activeMode = ref<'motor' | 'cycle'>('motor')

const start = ref('')
const end = ref('')
const activeIndex = ref(0)

// 每个方案宽度
const routeWidth = ref(0)

const wrapperRef = ref<null | HTMLElement>(null)
watch(() => props.routes, (newVal) => {
  if (newVal && Array.isArray(newVal) && newVal.length > 0) {
    routeWidth.value = (uni.getSystemInfoSync().windowWidth - uni.upx2px(40)) / newVal.length
    console.log(props.routes)
  }
})

const motorRoute = () => {

        activeMode.value='motor'

   emit('motorRoute')

}

const cycleRoute = () => {

    activeMode.value='cycle'
  emit('cycleRoute')

}
onMounted(() => {
  // 根据屏幕宽度平均分配
  if (props.routes && Array.isArray(props.routes) && props.routes.length > 0) {
    routeWidth.value = (uni.getSystemInfoSync().windowWidth - uni.upx2px(40)) / props.routes.length
  }
})

const setActive = (index: number) => {
  if (index === activeIndex.value) return
  activeIndex.value = index
  emit('change', index)
}

const safeAreaInsets = wx.getMenuButtonBoundingClientRect()

</script>

<style scoped>
.route-selector {
  position: fixed;
  width: 100%;
  top:0;
  bottom:150rpx;
  pointer-events: none; /* 整个容器不响应点击 */
  background-color: transparent;
}

/* 顶部输入框容器 */
.input-container {
  padding: 30rpx 30rpx;
  box-sizing: border-box;
  flex-direction: column;
  display: flex;
  background: #fff;
  margin: 0 20rpx; /* 左右留 20rpx 空白 */

  border-radius: 20rpx;
  overflow: hidden;
  height: auto;
  pointer-events: auto; /* 但这两个子元素可以点击 */
    box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.15), 0 5rpx 10rpx rgba(0, 0, 0, 0.1);

}

.input-container-sub {
  display: flex;
}

.route-input {
  flex: 1;
  height: 100%;
  padding: 0 40rpx;
  background: transparent;
  font-size: 28rpx;
  line-height: 80rpx;
}

.input-item-starter {
  position: relative;
  padding: 15rpx 0;
  background-color: #f2f2f2;
}

.input-item-end {
  position: relative;
  padding: 15rpx 0;
  background-color: #f2f2f2;
}

.input-item-starter .circle {
  position: absolute;
  transform: translateY(-50%);
  width: 15rpx;
  height: 15rpx;
  top: 50%;
  left: 15rpx;
  background-color: green;
  border-radius: 50%; /* 圆形 */
  /* 可选：加阴影 */
  box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.2);
}

.input-item-end .circle {
  position: absolute;
  transform: translateY(-50%);
  width: 15rpx;
  height: 15rpx;
  top: 50%;
  background-color: red;
  border-radius: 50%; /* 圆形 */
  /* 可选：加阴影 */
  left: 15rpx;

  box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.2);
}

.input-button {
  background-color: #f2f2f2;
  flex: 2;
}
.separator {
  width: 2rpx;
  background: #ccc;
  height: 60%;
  align-self: center;
}

/* 底部方案容器 */
.routes-container {
  background-color: #f7f7f7;
  padding: 0;
  position: absolute;
  pointer-events: auto; /* 但这两个子元素可以点击 */

  bottom: 0rpx;
  height: 18vh;
  overflow: hidden;
  border-radius: 32rpx 32rpx 0 0;
  left: 20rpx; /* 距离左边 20rpx */
  right: 20rpx; /* 距离右边 20rpx */
  width: auto;
    box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.15), 0 5rpx 10rpx rgba(0, 0, 0, 0.1);

}
.routes-swipe {
  height: 10vh;
  width: 100%;
  display: flex;
  position: relative;
}

/* 滑块背景 */
.active-bg {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: #ffffff;
  transition: transform 0.3s;
  z-index: 0;
  border-radius: 20rpx 20rpx 0 0;
}

/* 滑动 wrapper */
.routes-wrapper {
  display: flex;
  width: 100%;
  transition: transform 0.3s;
  height: 10vh;
}

/* 单条路线 */
.route-item {
  flex: 1;
  display: flex;
  justify-content: center;
  flex-direction: column;
  background: transparent;
  z-index: 1;
  padding: 10rpx;
  box-sizing: border-box;
  position: relative;
}

.start-button-wrapper {
  display: flex;
  height: 8vh;
  position: relative;
  align-items: center;
}

.start-button-wrapper button {
  background-color: black;
  color: #fff;
  height: 6vh;
  line-height: 6vh;
  border-radius: 3vh;
  width: 375rpx;
  right: 20rpx;
  position: absolute;
}

/* 白块滑动背景 */

/* 文本样式 */
.route-title {
  font-size: 28rpx;
  font-weight: bold;
}
.route-desc {
  font-size: 24rpx;
  color: #666;
}

.route-item.active .route-desc{
      color: #ea1763;

}
.route-item.active .route-title {
  color: #ea1763;
}

.method-wrapper {
  display: flex;
  margin-top: 20rpx;
  font-size: 28rpx;
  color: #333333;
}

.motor-button {
  background-color: #fff;
  height: 56rpx;
  line-height: 56rpx;
  border-radius: 28rpx;
  text-align: center;
    
}

.cycle-button {
  background-color: #fff;

  height: 56rpx;
  line-height: 56rpx;
  border-radius: 28rpx;
  margin-left: 40rpx;
  text-align: center;
}
.input-wrapper {
  flex: 13;
}

.motor-button.active {
  background-color: #007aff;
  color: #fff;
  font-weight: bold;
  width:150rpx;
  animation: expandBg 0.3s forwards;

  transition: width 0.3s;
}
.cycle-button.active {
  background-color: #13aa18;
  color: #fff;
  font-weight: bold;
  width:150rpx;
  animation: expandBg 0.3s forwards;

  transition: width 0.3s;


}

@keyframes expandBg {
  from { width: 0; }
  to { width: 150rpx; }
}
</style>
