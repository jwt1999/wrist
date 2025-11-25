<template>
  <view class="home-container">
    <view class="device-container">
      <view class="status-bar">
        <view class="connect-status"> <view class="connect-circle"></view> Connected</view>
        <view class="battery-wrapper" v-if="isConnected">
          <view class="battery-body">
            <view
              class="battery-inner"
              :style="{
                width: innerWidth,
                backgroundColor: innerColor,
              }"
            ></view>
          </view>
          <text class="battery-text">{{ battery }}%</text>
        </view>

        <!-- 未连接时显示灰色 -->
        <view v-else class="battery-wrapper">
          <view class="battery-body battery-off"></view>
          <text class="battery-text">--%</text>
        </view>
      </view>
      <view></view>
    </view>
    <view>
      <view class="word-bar">
        <view>Today's Plan</view>
        <view><button class="adjust-btn">Adjust Plan</button>
       </view>
      </view>
      <scroll-view class="plan-scroll" scroll-y>
  <!-- 有计划时 -->
  <view v-if="todayPlans.length" class="plan-list">
    <view
      v-for="(item, index) in todayPlans"
      :key="index"
      class="plan-item"
    >
      <!-- 左边圆形图片 -->
      <image
        class="plan-img"
        :src="item.image || '/static/0.gif'"
        mode="aspectFill"
      />
      <!-- 右侧文字 -->
      <view class="plan-info">
        <text class="plan-name">{{ item.title || '未命名动作' }}</text>
        <text class="plan-sets">
          {{
            item.sets && item.sets.length
              ? '共 ' + item.sets.length + ' 组'
              : (item.detail || '')
          }}
        </text>
      </view>
    </view>
  </view>

  <!-- 没有计划时 -->
  <view v-else class="plan-empty">
    <text>Today has no plan yet.</text>
  </view>
</scroll-view>

    </view>
    <view class="start-btn-wrapper">
  <view class="start-btn" @tap="startWorkout">
    <text class="start-text">START</text>
  </view>
</view>

  </view>
  <hmtBottomNav></hmtBottomNav>
  <HmtWorkout 
  :plans="todayPlans" 
  :is-active="isWorkoutActive" 
  @close="isWorkoutActive = false"
/>
</template>

<script setup lang="ts">
import { ref,computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import HmtWorkout from '@/components/hmtWorkout.vue';
// ... (Existing imports)

// ... (Existing refs)
const todayPlans = ref<PlanItem[]>([]) 
// ...

// 新增：控制训练抽屉显示
const isWorkoutActive = ref(false)

const startWorkout = () => {
  if (todayPlans.value.length === 0) {
    uni.showToast({ title: 'No plans today!', icon: 'error' });
    return;
  }
  isWorkoutActive.value = true;
};
// ...
const STORAGE_KEY = 'training_plans'

interface SetItem {
  weight: string
  reps: string
}

interface PlanItem {
  time: string
  title: string
  detail: string
  image?: string
  sets?: SetItem[]
  expanded?: boolean
}


const formatDate = (d: Date) => {
  const y = d.getFullYear()
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${day}`
}

const loadTodayPlan = () => {
  try {
    const today = formatDate(new Date())
    const raw = uni.getStorageSync(STORAGE_KEY)
    const allPlans = (raw || {}) as Record<string, PlanItem[]>
    todayPlans.value = allPlans[today] || []
  } catch {
    todayPlans.value = []
  }
}

// 页面显示时刷新今天计划
onShow(() => {
  loadTodayPlan()
})
const isConnected = ref(true)   // 是否蓝牙连接
const battery = ref(75)         // 电量 0~100

// 电池外壳的宽度（rpx），要和 .battery-body 里的 width 对应
const BATTERY_WIDTH = 70 // 跟 CSS 里保持一致

const innerWidth = computed(() => {
  // 电量 0~100 → 宽度 0~BATTERY_WIDTH rpx
  const w = (battery.value / 100) * BATTERY_WIDTH
  return `${w}rpx`
})

// 根据电量自动变色
const innerColor = computed(() => {
  if (battery.value >= 60) return '#4cd964'     // 绿色
  if (battery.value >= 30) return '#ffcc00'     // 黄色
  return '#ff3b30'                              // 红色
})


</script>

<style scoped>
.home-container {
  padding: 30rpx;
}

.device-container {
  border-radius: 20rpx;
  background-color: #333333;
  height: 300rpx;
}

.status-bar{
  padding:10rpx 20rpx;
  display: flex;
  justify-content: space-between;
}

.connect-status {
  display: flex;
  align-items: center;
  color: white;
  justify-content: space-between;
}
.connect-circle {
  width: 20rpx;
  border-radius: 10rpx;
  height: 20rpx;
  margin-right: 20rpx;
  background-color: red;
}

.battery-wrapper {
  display: flex;
  align-items: center;
}

.battery-body {
  width: 70rpx;             /* ⬅ 和 JS 里的 BATTERY_WIDTH 对应 */
  height: 28rpx;
  border: 3rpx solid #fff;   /* 建议用白色边框，在灰/黑背景里更清楚 */
  border-radius: 6rpx;
  position: relative;
  margin-right: 10rpx;
  box-sizing: border-box;
  overflow: hidden;
}

.battery-body::after {
  content: '';
  position: absolute;
  right: -8rpx;
  top: 6rpx;
  width: 6rpx;
  height: 14rpx;
  background-color: #fff;
  border-radius: 2rpx;
}


.battery-inner {
  height: 100%;
  background-color: #4cd964;
  border-radius: 4rpx;
  transition: all 0.3s; /* 平滑动画 */
}

.battery-text {
  font-size: 26rpx;
  margin-left: 6rpx;
  color:white;
}

.battery-off {
  border-color: #ccc !important;
}

.word-bar{
  margin-top: 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
    font-size: 48rpx;
    font-weight: 900;

}

.adjust-btn{
  background-color: white !important;
  font-size: 28rpx;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
  border: 2rpx black solid;
}


.start-btn-wrapper {
  margin-top: 40rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.start-btn {
  width: 200rpx;
  height: 200rpx;
  border-radius: 50%;
  background-color: #333333;       /* 按钮底色 */
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 15rpx 40rpx rgba(0, 0, 0, 0.35);  /* 悬浮阴影 */
}

.start-text {
  color: #fff;
  font-size: 32rpx;
  font-weight: 700;
  letter-spacing: 4rpx;  /* 字母拉开一点，更像按键 */
}


.plan-scroll {
  height: 600rpx; /* 看你页面布局需要，也可以用 flex:1 */
}

.plan-list {
  display: flex;
  flex-direction: column;
}

.plan-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 16rpx 0;
}

.plan-item + .plan-item {
  border-top: 1rpx solid #f0f0f0;
}

.plan-img {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  border: 4rpx solid #000;
  margin-right: 20rpx;
}

.plan-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.plan-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.plan-sets {
  margin-top: 4rpx;
  font-size: 24rpx;
  color: #999;
}

.plan-empty {
  padding: 30rpx 0;
  text-align: center;
  font-size: 26rpx;
  color: #aaa;
}


</style>

