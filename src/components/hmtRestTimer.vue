<template>
  <view v-if="isActive" class="rest-modal-overlay">
    <view class="rest-modal">
      <text class="rest-title">REST</text>

      <view class="timer-circle-wrapper">
        <view
          class="timer-circle"
          :style="{
              // 填充：conic-gradient(已逝去灰色, 剩余黑色)
              // restProgress 是剩余百分比 (100 -> 0)
              background: `conic-gradient(#e0e0e0 ${100 - restProgress}%, #000 0%)`,
          }"
        >
          </view>

        <text class="timer-value">{{ displayTime }}</text>
      </view>

      <view class="rest-controls">
        <button class="control-btn" hover-class="btn-hover-small" @click="adjustTime(-10)">- 10s</button>
        <button class="control-btn" hover-class="btn-hover-small" @click="adjustTime(10)">+ 10s</button>
      </view>

      <button class="skip-btn" hover-class="btn-hover-plain" @click="skipRest">
        SKIP REST
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits, watch, onUnmounted } from 'vue'

const props = defineProps<{
  initialDuration: number // 初始休息时间，由父组件传入
  isActive: boolean // 控制组件显示和计时开始
}>()

// 定义组件事件：计时完成、跳过、调整时间
const emit = defineEmits(['time-complete', 'skip', 'duration-adjusted'])

// --- Timer State ---
const DEFAULT_DURATION = 60 // 核心修改 1: 定义默认值
const currentRestDuration = ref<number>(DEFAULT_DURATION) // 总休息时长
const restTime = ref<number>(DEFAULT_DURATION) // 剩余时间
const timerInterval = ref<number | null>(null)

// --- Computed Values ---

// displayTime 使用 Math.ceil() 确保显示向上取整的秒数
const displayTime = computed(() => {
  const t = Math.ceil(restTime.value)
  const minutes = Math.floor(t / 60)
  const seconds = t % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})

// 进度条百分比计算 (剩余百分比 100% -> 0%)
const restProgress = computed(() => {
  if (currentRestDuration.value <= 0) return 0;
  // 核心：使用 剩余时间 / 总时长 计算百分比
  return (restTime.value / currentRestDuration.value) * 100;
})

// --- Methods ---

// 核心修改 2: 强制重置计时器到 60 秒
const startRest = () => {
  // 清理旧计时器
  if (timerInterval.value !== null) {
    clearInterval(timerInterval.value)
  }

  // 强制重置为 60 秒
  currentRestDuration.value = DEFAULT_DURATION 
  restTime.value = DEFAULT_DURATION

  // 核心计时逻辑: 100ms 匀速减少
  timerInterval.value = setInterval(() => {
    if (restTime.value > 0) {
      restTime.value = Math.max(0, restTime.value - 0.1)
    } else {
      // 计时完成
      clearInterval(timerInterval.value!)
      emit('time-complete')
    }
  }, 100)
}

// 调整休息时间 (逻辑已根据您的要求重写)
const adjustTime = (delta: number) => {

  // 1. 减少 (delta < 0)：总时长不变，剩余时间减少
  if (delta < 0) {
      let newRestTime = restTime.value + delta; // 剩余时间 - 10

      // 边界检查：如果时间调整后小于等于 0，则直接跳过
      if (newRestTime <= 0) {
          skipRest();
          return;
      }
      
      // 确保最短休息时间（例如 5 秒）
      if (newRestTime < 5) {
          newRestTime = 5;
          uni.showToast({ title: 'Min time reached (5s)', icon: 'none' })
      }
      
      // 保持总时长不变 (currentRestDuration)
      restTime.value = newRestTime;
      emit('duration-adjusted', delta); 

  // 2. 增加 (delta > 0)：总时长和剩余时间同时增加
  } else if (delta > 0) {
      let newRestTime = restTime.value + delta;     // 剩余时间 + 10
      let newDuration = currentRestDuration.value + delta; // 总时长 + 10
      
      // 限制最大时间（例如 300 秒，可选）
      if (newDuration > 300) {
          uni.showToast({ title: 'Max time reached (300s)', icon: 'none' });
          return;
      }

      restTime.value = newRestTime;
      currentRestDuration.value = newDuration;
      emit('duration-adjusted', delta);
  }
}


// 跳过休息
const skipRest = () => {
  if (timerInterval.value !== null) {
    clearInterval(timerInterval.value)
    timerInterval.value = null
  }
  emit('skip')
}

// --- Lifecycle & Watchers ---

// 监听 isActive 属性，控制计时的开始/停止
watch(() => props.isActive, (newVal) => {
  if (newVal) {
    startRest() // 核心修改 3: 每次打开都调用 startRest() 强制重置为 60s
  } else {
    // 组件隐藏时停止计时
    if (timerInterval.value !== null) {
        clearInterval(timerInterval.value)
        timerInterval.value = null
    }
  }
}, { immediate: true })

onUnmounted(() => {
  if (timerInterval.value !== null) {
    clearInterval(timerInterval.value)
  }
})

</script>

<style scoped lang="scss">
/* --- Rest Modal --- */
.rest-modal-overlay {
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

.rest-modal {
  width: 600rpx;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  text-align: center;
}

.rest-title {
  font-size: 48rpx;
  font-weight: 800;
  color: #000;
  display: block;
  margin-bottom: 30rpx;
}

.timer-circle-wrapper {
  margin: 40rpx auto;
  width: 280rpx;
  height: 280rpx;
  position: relative;
  border-radius: 50%;

  /* timer-circle-wrapper 没有旋转 */
  
  .timer-circle {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    /* 取消过渡 */
    transition: none;
    transform: scaleX(-1); /* 核心修改: 左右镜像翻转进度条 */

    // 中间掏空，露出白色背景
    &::after {
        content: '';
        position: absolute;
        width: 85%;
        height: 85%;
        background-color: #fff;
        border-radius: 50%;
        z-index: 1;
        box-shadow: inset 0 0 0 1px #f0f0f0;
        /* 抵消父级 (timer-circle) 的 scaleX(-1) 镜像，保持圆圈正直 */
    }
  }

  .timer-value {
    /* 文本保持正直 */
    position: absolute;
    top: 50%;
    left: 50%;
    /* 抵消 timer-circle 的 scaleX(-1) 镜像，保持文字正直 */
    transform: translate(-50%, -50%);
    z-index: 2;
    font-size: 72rpx;
    font-weight: 900;
    color: #000;
  }
}

.rest-controls {
  display: flex;
  justify-content: center;
  gap: 30rpx;
  margin-bottom: 40rpx;
}

.control-btn {
  background-color: #f0f0f0;
  color: #333;
  font-size: 28rpx;
  height: 60rpx;
  line-height: 60rpx;
  padding: 0 30rpx;
  border-radius: 30rpx;
}

.skip-btn {
  background-color: #fff;
  color: #000;
  border: 1px solid #000;
  font-size: 30rpx;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
}
</style>