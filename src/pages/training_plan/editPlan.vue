<template>
  <view class="edit-container">
    <!-- 顶部：Cancel / 日期 / Save -->
    <view class="edit-header">
      <button class="header-btn cancel" @tap="onCancel">Cancel</button>
      <text class="edit-date">{{ date }}</text>
      <button class="header-btn save" @tap="onSave">Save</button>
    </view>

    <!-- 中间滚动区域 -->
    <scroll-view class="edit-scroll" scroll-y>
      <!-- 没有计划时的提示 -->
      <view v-if="!formItems.length" class="edit-empty">
        <text>当前没有训练计划，点击下方 “Add Action” 开始制定吧～</text>
      </view>

      <!-- 动作列表：每一项是一个可展开卡片 -->
      <view
        v-for="(item, index) in formItems"
        :key="index"
        class="edit-item"
      >
        <!-- 卡片头部：图片 + 名称 + 组数 + 展开箭头 -->
        <view class="edit-item-main" @tap="toggleExpand(index)">
          <image
            class="edit-item-image"
            :src="item.image || '/static/0.gif'"
            mode="aspectFill"
          />
          <view class="edit-item-info">
            <text class="edit-item-title">{{ item.title || '未命名动作' }}</text>
            <text class="edit-item-sets">共 {{ item.sets.length }} 组</text>
          </view>
   
        </view>

        <!-- 展开区域：每组重量 + 次数，底部新增一组按钮 -->
        <view v-if="item.expanded" class="edit-item-sets-wrapper">
          <view
            v-for="(set, sIndex) in item.sets"
            :key="sIndex"
            class="edit-set-row"
          >
            <text class="edit-set-label">第 {{ sIndex + 1 }} 组</text>
            <input
              class="edit-set-input"
              v-model="set.weight"
              placeholder="重量 (kg)"
            />
            <input
              class="edit-set-input"
              v-model="set.reps"
              placeholder="次数"
            />
          </view>

          <view class="edit-add-set-btn" @tap="addSet(index)">
            <text>+ 新增一组</text>
          </view>
        </view>
      </view>

      <!-- 占位，避免被底部按钮遮挡 -->
      <view style="height: 20rpx"></view>
    </scroll-view>

    <!-- 底部两个固定按钮 -->
    <view class="edit-bottom-bar">
      <button class="bottom-btn add" @tap="drawerVisible = true">
        + Add Action
      </button>
      <button class="bottom-btn save" @tap="onSave">Apply Templete</button>
    </view>
  </view>

  <!-- 动作选择抽屉组件 -->
  <hmtActionPicker
    v-model:modelValue="drawerVisible"
    :actions="allActions"
    @confirm="onActionPicked"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const drawerVisible = ref(false)

interface RawAction {
  id: string
  name: string
  image: string
  category: string // back / leg / shoulder / arm / chest
}

// 抽屉中的动作列表
const allActions = ref<RawAction[]>([
  { id: 'back_1', name: '引体向上', image: '/static/0.gif', category: 'back' },
  { id: 'back_2', name: '高位下拉', image: '/static/0.gif', category: 'back' },

  { id: 'leg_1', name: '深蹲', image: '/static/0.gif', category: 'leg' },
  { id: 'leg_2', name: '箭步蹲', image: '/static/0.gif', category: 'leg' },

  { id: 'shoulder_1', name: '肩上推举', image: '/static/0.gif', category: 'shoulder' },
  { id: 'shoulder_2', name: '侧平举', image: '/static/0.gif', category: 'shoulder' },

  { id: 'arm_1', name: '哑铃弯举', image: '/static/0.gif', category: 'arm' },
  { id: 'arm_2', name: '臂屈伸', image: '/static/0.gif', category: 'arm' },

  { id: 'chest_1', name: '卧推', image: '/static/0.gif', category: 'chest' },
  { id: 'chest_2', name: '俯卧撑', image: '/static/0.gif', category: 'chest' },
])

// 每一组
interface SetItem {
  weight: string
  reps: string
}

// 每一个动作项
interface PlanItem {
  time: string        // 兼容之前结构，暂时不用
  title: string       // 动作名称
  detail: string      // 兼容之前结构，暂时不用
  image?: string      // 动作图片
  sets: SetItem[]     // 每组重量 + 次数
  expanded?: boolean  // 当前卡片是否展开
}

const STORAGE_KEY = 'training_plans'

const date = ref('')
const formItems = ref<PlanItem[]>([])

// 从动作选择器里拿到选中的动作，追加到列表
const onActionPicked = (items: RawAction[]) => {
  items.forEach((a) => {
    formItems.value.push({
      time: '',
      title: a.name,
      detail: '',
      image: a.image,
      sets: [
        {
          weight: '',
          reps: '',
        },
      ],
      expanded: false, // 新加的默认展开
    })
  })
}

const formatDate = (d: Date) => {
  const y = d.getFullYear()
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${day}`
}

// 如果你还想手动加一个空动作，可以用这个
const addItem = () => {
  formItems.value.push({
    time: '',
    title: '',
    detail: '',
    image: '/static/0.gif',
    sets: [
      {
        weight: '',
        reps: '',
      },
    ],
    expanded: false,
  })
}

// 展开 / 收起某一个卡片
const toggleExpand = (index: number) => {
  formItems.value.forEach((item, i) => {
    if (i === index) {
      // 当前这张：切换展开/收起
      item.expanded = !item.expanded
    } else {
      // 其他全部收起
      item.expanded = false
    }
  })
}


// 给某个动作新增一组
const addSet = (index: number) => {
  formItems.value[index].sets.push({
    weight: '',
    reps: '',
  })
}

const onSave = () => {
  const d = date.value || formatDate(new Date())

  // 过滤掉完全空白的动作
  const cleanItems = formItems.value.filter((item) => {
    const basic = item.title.trim() || item.detail.trim()
    const hasSet =
      item.sets &&
      item.sets.some((s) => s.weight.trim() || s.reps.trim())
    return basic || hasSet
  })

  try {
    const raw = uni.getStorageSync(STORAGE_KEY)
    const allPlans = (raw || {}) as Record<string, PlanItem[]>

    if (cleanItems.length) {
      allPlans[d] = cleanItems
    } else if (allPlans[d]) {
      delete allPlans[d]
    }

    uni.setStorageSync(STORAGE_KEY, allPlans)

    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 400)
  } catch {
    uni.showToast({ title: '保存失败', icon: 'none' })
  }
}

onLoad((options) => {
  const d = (options?.date as string) || formatDate(new Date())
  date.value = d

  try {
    const raw = uni.getStorageSync(STORAGE_KEY)
    const allPlans = (raw || {}) as Record<string, any[]>
    const list = allPlans[d] || []

    // 做一次兼容，把旧数据转成新结构
    formItems.value = list.map((p: any) => ({
      time: p.time || '',
      title: p.title || '',
      detail: p.detail || '',
      image: p.image || '/static/0.gif',
      sets:
        Array.isArray(p.sets) && p.sets.length
          ? p.sets.map((s: any) => ({
              weight: s.weight || '',
              reps: s.reps || '',
            }))
          : [
              {
                weight: '',
                reps: '',
              },
            ],
      expanded: false,
    }))
  } catch {
    formItems.value = []
  }
})

const onCancel = () => {
  uni.navigateBack()
}
</script>

<style scoped>
.edit-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  box-sizing: border-box;
  padding: 20rpx;
  background-color: #f5f5f5;
}

/* 顶部容器 */
.edit-header {
  flex-shrink: 0;
  height: 88rpx;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 中间日期文本 */
.edit-date {
  font-size: 32rpx;
  font-weight: 600;
  text-align: center;
}

/* 顶部按钮通用样式 */
.header-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  padding: 10rpx 26rpx;
  font-size: 28rpx;
  background-color: transparent;
  border: none;
}

/* 左按钮贴左边 */
.header-btn.cancel {
  left: 0;
  color: #333333;
  font-weight: 400;
}

/* 右按钮贴右边 */
.header-btn.save {
  right: 0;
  color: #333333;
  font-weight: 900;
}

/* 中间滚动区域 */
.edit-scroll {
  flex: 1;
  min-height: 0;
}

/* 空状态 */
.edit-empty {
  padding: 40rpx 20rpx;
  text-align: center;
  font-size: 26rpx;
  color: #888;
}

/* 编辑卡片整体 */
.edit-item {
  background: white;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

/* 卡片头部：图片 + 文本 + 箭头 */
.edit-item-main {
  flex-direction: row;
  display: flex;
  align-items: center;
}

/* 左侧图片：圆形 + 黑色边框 */
.edit-item-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  border: 4rpx solid #000;
  margin-right: 20rpx;
}

/* 文本区域 */
.edit-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.edit-item-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
}

.edit-item-sets {
  margin-top: 4rpx;
  font-size: 24rpx;
  color: #999;
}


/* 展开区域：所有组 */
.edit-item-sets-wrapper {
  margin-top: 16rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid #eee;
}

/* 单组行 */
.edit-set-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.edit-set-label {
  width: 140rpx;
  font-size: 24rpx;
  color: #666;
}

/* 重量 / 次数输入框 */
.edit-set-input {
  flex: 1;
  border: 1rpx solid #ccc;
  padding: 10rpx 14rpx;
  border-radius: 10rpx;
  font-size: 24rpx;
  background: #fafafa;
  margin-left: 10rpx;
}

/* 新增一组按钮 */
.edit-add-set-btn {
  margin-top: 8rpx;
  padding: 14rpx 0;
  border-radius: 999rpx;
  border: 1rpx dashed #333;
  text-align: center;
  font-size: 26rpx;
  color: #333;
}

/* 底部固定按钮栏 */
.edit-bottom-bar {
  flex-shrink: 0;
  height: 120rpx;
  border-top: 1px solid #dfdfdf;
  padding: 20rpx;
  background: #ffffff;
  display: flex;
  gap: 20rpx;
  z-index: 1000;
}

/* 按钮样式 */
.bottom-btn {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 30rpx;
  background-color: #fff;
  border: transparent 0px solid !important;
  font-weight: 600;
}

.bottom-btn.add {
  color: black;
  background: white;
}

.bottom-btn.save {
  color: black;
}
</style>

<style>
/* 覆盖小程序 button 默认伪元素边框 */
wx-button::after {
  border: none !important;
}
</style>
