<template>
  <view class="container">
    <!-- 日历 -->
    <view class="calendar-wrapper">
      <uni-calendar
        :insert="true"
        :selected="selectedDays"
        :lunar="false"
        :showMonth="false"
        @change="onChange"
      />
    </view>

    <!-- 训练计划列表 -->
    <view class="plan-wrapper" @tap="goCreatePlan">
      <!-- 有训练计划：用 scroll-view 包住列表 -->
      <scroll-view
        v-if="currentPlanItems.length"
        class="plan-scroll"
        :scroll-y="true"
        enhanced
        :show-scrollbar="false"
      >
        <view class="plan-list">
          <view class="plan-item" v-for="(item, index) in currentPlanItems" :key="index">
            <!-- 左侧动图 -->
            <image class="plan-icon" src="/static/0.gif" mode="aspectFill" />

            <!-- 中间内容：标题 + 组数 -->
            <view class="plan-center">
              <text class="plan-title">{{ item.title }}</text>
              <text class="plan-sets-gray">{{ item.detail }}</text>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 没有计划：加号 -->
      <view v-else class="plan-empty" @tap="goCreatePlan">
        <view class="plan-empty-plus">+</view>
      </view>
    </view>
  </view>
  <hmtBottomNav></hmtBottomNav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface PlanItem {
  time: string
  title: string
  detail: string
}

// 当前选中的日期，格式：YYYY-MM-DD
const selectedDate = ref('')

// 跳转创建/编辑计划页面（带上日期参数）
const goCreatePlan = () => {
  const date = selectedDate.value || formatDate(new Date())
  uni.navigateTo({
    url: `/pages/training_plan/editPlan?date=${date}`,
  })
}

// 简单的训练计划示例，根据日期来展示（你可以改成从接口拉取）
const plans = ref<Record<string, PlanItem[]>>({
  '2025-11-24': [
    {
      time: '06:30',
      title: '引体向上',
      detail: '4组',
    },
    {
      time: '18:00',
      title: '上斜杠铃卧推',
      detail: '4组',
    },
    {
      time: '19:00',
      title: '哑铃推举',
      detail: '4组',
    },
    {
      time: '20:00',
      title: '核心训练',
      detail: '4组',
    },
    {
      time: '21:00',
      title: '下斜哑铃卧推',
      detail: '4组',
    },
  ],
  '2025-11-25': [
    {
      time: '19:30',
      title: '力量耐力训练',
      detail: '4组',
    },
  ],
})

// 当前日期对应的计划列表
const currentPlanItems = computed<PlanItem[]>(() => {
  if (!selectedDate.value) return []
  return plans.value[selectedDate.value] || []
})

// 在日历中标记哪些天有训练计划
const selectedDays = computed(() =>
  Object.keys(plans.value).map((date) => ({
    date,
    info: '',
  })),
)

// 格式化日期为 YYYY-MM-DD
const formatDate = (date: Date) => {
  const y = date.getFullYear()
  const m = `${date.getMonth() + 1}`.padStart(2, '0')
  const d = `${date.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${d}`
}

// 日历日期变化回调
const onChange = (e: any) => {
  selectedDate.value = e.fulldate
}

onMounted(() => {
  selectedDate.value = formatDate(new Date())
})
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  height: 90vh;
  background-color: #fff;
  padding: 20rpx;
  box-sizing: border-box;
}

/* 日历区域 */
.calendar-wrapper {
  border-radius: 16rpx;
  height: 60vh;
  background-color: #fff;
  box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.04);
}

/* 计划列表区域 */
.plan-wrapper {
  height: 30vh;
  overflow: hidden;
  padding: 20rpx 20rpx 0rpx 20rpx;
  border-radius: 20rpx;
  border: black 1px solid;
  background-color: #f5f5f5;
  /* box-shadow: 0 12rpx 24rpx rgba(0, 0, 0, 0.16); */
  box-sizing: border-box;
  display: flex;
}

/* 可滚动区域要占满 plan-wrapper 剩余高度 */
.plan-scroll {
  flex: 1;
  height: 100%;
}

/* 列表内容 */
.plan-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.plan-item {
  display: flex;
  flex-direction: row;
  padding-bottom: 16rpx;
  border-bottom-width: 1rpx;
  border-bottom-style: solid;
  border-bottom-color: #f0f0f0;
}

.plan-item:last-child {
  border-bottom-width: 0;
}

.plan-time {
  width: 140rpx;
  font-size: 30rpx;
  font-weight: 500;
  color: #007aff;
}

.plan-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.plan-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
}

.plan-detail {
  margin-top: 6rpx;
  font-size: 26rpx;
  color: #777;
}

/* 无计划时，加号居中 */
.plan-empty {
  flex: 1;
  align-items: center;
  justify-content: center;
  display: flex;
}

/* 中间的加号圆圈 */
.plan-empty-plus {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  border: 4rpx solid black;
  font-size: 72rpx;
  line-height: 100rpx;
  text-align: center;
  color: black;
}

/* 左侧小动图（圆形 + 黑色边框） */
.plan-icon {
  width: 65rpx; /* 你可以调大小 */
  height: 65rpx;
  border-radius: 50%; /* ⭕ 圆形 */
  border: 2rpx solid black; /* 黑色外边框 */
  object-fit: cover; /* 裁剪成圆形更美观 */
  margin-right: 20rpx;
}

/* 中间文字区（标题 + 组数） */
.plan-center {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 动作名称（标题） */
.plan-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
}

/* 灰色组数文字（动作名称下方） */
.plan-sets-gray {
  font-size: 24rpx;
  color: #888;
  margin-top: 6rpx;
}

/* ===== 下面保持你原来的日历样式 ===== */

::v-deep .uni-calendar-item__weeks-box-circle {
  top: auto !important;
  right: auto !important;
  bottom: 6rpx;
  left: 50%;
  transform: translateX(-50%);
  background-color: black !important;
}

::v-deep .uni-calendar-item--checked.uni-calendar-item__weeks-box {
  border-radius: 50% !important;
  background-color: transparent !important;
  box-sizing: border-box !important;
  box-shadow: 0 0 0 4rpx black inset;
}

::v-deep .uni-calendar-item--isDay.uni-calendar-item__weeks-box {
  border-radius: 50% !important;
  background-color: transparent !important;
  box-sizing: border-box !important;
  box-shadow: 0 0 0 4rpx black inset;
}

/* 所有日期数字正常样式 */
::v-deep .uni-calendar-item__weeks-box-text {
  background-color: transparent !important;
  font-size: 28rpx !important;
  font-weight: bold !important;
  color: black !important;
  opacity: 1 !important;
}

/* 禁用日期 */
::v-deep .uni-calendar-item--disable .uni-calendar-item__weeks-box-text {
  color: #c0c0c0 !important;
  font-weight: normal !important;
}

::v-deep .uni-calendar-item__weeks-lunar-text{
    display: none !important;
}

/* 隐藏右上角“今日 / 回到今天”按钮 */
::v-deep .uni-calendar__backtoday {
  display: none !important;
}

/* 头部整体居中，用来放年月文字 */
::v-deep .uni-calendar__header {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 左箭头固定在最左边 */
::v-deep .uni-calendar__header-btn-box:first-of-type {
  position: absolute;
  left: 24rpx;
}

/* 右箭头固定在最右边 */
::v-deep .uni-calendar__header-btn-box:last-of-type {
  position: absolute;
  right: 24rpx;
}

/* 覆盖星期标题为英文（Sun ~ Sat） */
:deep(.uni-calendar__weeks-day:nth-child(1) .uni-calendar__weeks-day-text::after) {
  content: 'Sun';
}
:deep(.uni-calendar__weeks-day:nth-child(2) .uni-calendar__weeks-day-text::after) {
  content: 'Mon';
}
:deep(.uni-calendar__weeks-day:nth-child(3) .uni-calendar__weeks-day-text::after) {
  content: 'Tue';
}
:deep(.uni-calendar__weeks-day:nth-child(4) .uni-calendar__weeks-day-text::after) {
  content: 'Wed';
}
:deep(.uni-calendar__weeks-day:nth-child(5) .uni-calendar__weeks-day-text::after) {
  content: 'Thu';
}
:deep(.uni-calendar__weeks-day:nth-child(6) .uni-calendar__weeks-day-text::after) {
  content: 'Fri';
}
:deep(.uni-calendar__weeks-day:nth-child(7) .uni-calendar__weeks-day-text::after) {
  content: 'Sat';
}

/* 隐藏原来的中文星期文字 */
:deep(.uni-calendar__weeks-day-text) {
  font-size: 0 !important;
}

/* 设置英文星期的样式 */
:deep(.uni-calendar__weeks-day-text::after) {
  font-size: 26rpx;
  color: #666;
}
</style>
