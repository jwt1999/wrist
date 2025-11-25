<template>
  <view v-if="isActive" class="workout-drawer">

    <view v-if="!isFinished" class="workout-main">
      <view class="close-btn" @click="$emit('close')">
        <text>✕</text>
      </view>

      <view class="action-header">
        <text class="action-title">{{ currentAction.title }}</text>
        <text class="set-info">{{ currentSetInfo }}</text>
      </view>

      <view class="action-visuals">
        <image
          class="action-img"
          :src="currentAction.image || '/static/default.jpg'"
          mode="aspectFit"
        />

        <view class="set-reps-info">
          <text class="weight">{{ currentSet.weight || 'N/A' }} KG</text>
          <text class="times">x {{ currentSet.reps || 'N/A' }}</text>
        </view>
      </view>

      <view class="action-controls">
        <button class="next-btn" hover-class="btn-hover" @click="completeSet">
          {{ isLastSet ? 'ACTION COMPLETE' : 'SET COMPLETE' }}
        </button>
      </view>
    </view>

    <HmtRestTimer 
      :is-active="isResting"
      :initial-duration="restInitialTime"
      @skip="handleRestSkip"
      @time-complete="handleRestSkip"
      @duration-adjusted="handleDurationAdjust"
    />

    <view v-if="isFinished" class="finish-modal-overlay">
      <view class="finish-modal">
        <text class="finish-icon">✅</text>
        <text class="finish-title">WORKOUT COMPLETE!</text>
        <text class="finish-subtitle">Great job on your training today.</text>

        <view class="finish-stats">
          <view class="stat-item">
            <text class="stat-label">Duration</text>
            <text class="stat-value">{{ formatDuration(totalDuration) }}</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">Total Actions</text>
            <text class="stat-value">{{ plans.length }}</text>
          </view>
        </view>

        <button class="done-btn" hover-class="btn-hover" @click="$emit('close')">DONE</button>
      </view>
    </view>

  </view>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits } from 'vue'
import HmtRestTimer from './hmtRestTimer.vue'
// 核心修改 2: 引入 RestTimerModal 组件

interface SetItem {
  weight: string | number
  reps: string | number
}

interface PlanItem {
  time: string
  title: string
  detail: string
  image?: string
  sets?: SetItem[]
}

const props = defineProps<{
  plans: PlanItem[]
  isActive: boolean
}>()

const emit = defineEmits(['close'])

// --- Workout State ---
const currentActionIndex = ref(0)
const currentSetIndex = ref(0)
const isResting = ref(false) // 仅用于控制弹窗显示，计时逻辑已移入子组件
const isFinished = ref(false)

// --- Timer State ---
const restInitialTime = ref(60) // 休息时间作为 ref，方便在父组件修改

const startTime = ref(Date.now())

// --- Computed Values ---

const totalDuration = computed(() => {
    return Math.floor((Date.now() - startTime.value) / 1000)
})

const currentAction = computed<PlanItem>(() => {
  return props.plans[currentActionIndex.value] || {} as PlanItem
})

const currentSet = computed<SetItem>(() => {
  return currentAction.value.sets?.[currentSetIndex.value] || {} as SetItem
})

const currentSetInfo = computed(() => {
  if (!currentAction.value.sets) return 'N/A'
  return `Set ${currentSetIndex.value + 1} of ${currentAction.value.sets.length}`
})

const isLastSet = computed(() => {
  return currentSetIndex.value === (currentAction.value.sets?.length || 0) - 1
})

const isLastAction = computed(() => {
  return currentActionIndex.value === props.plans.length - 1
})

// --- Methods ---

const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

// 开始休息 (仅设置状态，计时逻辑由子组件的 watch 触发)
const startRest = () => {
  isResting.value = true
}

// 核心修改 3: 接收子组件发出的跳过/完成事件，并处理流程跳转
const handleRestSkip = () => {
  isResting.value = false

  if (isLastSet.value) {
    // 上一动作结束，进入下一动作的第一组
    currentActionIndex.value++
    currentSetIndex.value = 0
  } else {
    // 进入同一动作的下一组
    currentSetIndex.value++
  }
}

// 核心修改 4: 接收子组件发出的时间调整事件 (可选，如果父组件需要记录或影响初始值)
const handleDurationAdjust = (delta: number) => {
    // 可以在这里更新下一次休息的初始时间
    restInitialTime.value = Math.max(5, restInitialTime.value + delta); 
}

// 完成当前组，进入休息或下一动作
const completeSet = () => {
  if (isLastSet.value) {
    if (isLastAction.value) {
      endWorkout()
    } else {
      startRest() // 进入休息
    }
  } else {
    startRest() // 进入休息
  }
}

// 训练流程结束
const endWorkout = () => {
  isResting.value = false
  isFinished.value = true
}

// 组件关闭时重置所有状态 (保持不变)
const resetState = () => {
    currentActionIndex.value = 0
    currentSetIndex.value = 0
    isResting.value = false
    isFinished.value = false
    restInitialTime.value = 60
    startTime.value = Date.now()
}
</script>

<style scoped lang="scss">
/* --- Full Screen Drawer --- */
.workout-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #f8f8f8;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

/* --- Main Workout Screen --- */
.workout-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 40rpx;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 40rpx;
  right: 40rpx;
  font-size: 40rpx;
  color: #333;
  opacity: 0.5;
  z-index: 10;
}

.action-header {
  text-align: center;
  margin-bottom: 40rpx;

  .action-title {
    font-size: 52rpx;
    font-weight: 800;
    color: #000;
    display: block;
  }

  .set-info {
    font-size: 30rpx;
    color: #666;
    margin-top: 10rpx;
    display: block;
  }
}

.action-visuals {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 15rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 40rpx;
}

.action-img {
  width: 90%;
  height: 90%;
  max-height: 600rpx;
  border-radius: 10rpx;
}

.set-reps-info {
  margin-top: 30rpx;
  display: flex;
  gap: 30rpx;
  padding: 20rpx 0;
  font-size: 36rpx;
  font-weight: 700;
  color: #000;

  .times {
    color: #666;
  }
}

.action-controls {
  padding-bottom: 40rpx;

  .next-btn {
    width: 100%;
    background-color: #000;
    color: #fff;
    font-size: 34rpx;
    font-weight: 700;
    height: 100rpx;
    line-height: 100rpx;
    border-radius: 50rpx;
    letter-spacing: 2rpx;
  }
}

/* --- Finish Modal --- */
.finish-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 1010;
  display: flex;
  justify-content: center;
  align-items: center;
}

.finish-modal {
  width: 600rpx;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 80rpx 40rpx;
  text-align: center;
}

.finish-icon {
  font-size: 100rpx;
  display: block;
  margin-bottom: 20rpx;
}

.finish-title {
  font-size: 48rpx;
  font-weight: 800;
  color: #000;
  display: block;
  margin-bottom: 10rpx;
}

.finish-subtitle {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 60rpx;
}

.finish-stats {
  width: 100%;
  margin-bottom: 60rpx;
  display: flex;
  justify-content: space-around;

  .stat-item {
    display: flex;
    flex-direction: column;

    .stat-label {
      font-size: 22rpx;
      color: #999;
      text-transform: uppercase;
      margin-bottom: 5rpx;
    }
    .stat-value {
      font-size: 36rpx;
      font-weight: 700;
      color: #000;
    }
  }
}

.done-btn {
  @extend .next-btn;
  width: 80%;
}

/* Hover States */
.btn-hover {
  opacity: 0.8;
  transform: scale(0.99);
}

.btn-hover-small {
  opacity: 0.9;
}

.btn-hover-plain {
  opacity: 0.8;
}

</style>