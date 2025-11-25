<template>
  <view v-if="modelValue" class="drawer-mask" @tap="close">
    <view class="drawer-panel" @tap.stop>
      <!-- 顶部 -->
      <view class="drawer-header">
        <view class="drawer-back" @tap="close">‹ Back</view>
        <text class="drawer-title">选择动作</text>
        <!-- 右上角已选数量去掉，这里留个空占位让标题居中 -->
        <view class="drawer-header-placeholder"></view>
      </view>

      <!-- 主体：左侧分类 + 右侧动作 -->
      <view class="drawer-body">
        <!-- 左侧导航 -->
        <view class="drawer-category-list">
          <view
            v-for="cat in categories"
            :key="cat.key"
            class="drawer-category-item"
            :class="{ active: cat.key === activeCategory }"
            @tap="activeCategory = cat.key"
          >
            <text class="drawer-category-text">{{ cat.label }}</text>

            <view
              v-if="categoryCount(cat.key) > 0"
              class="drawer-category-badge"
            >
              <text class="badge-text">{{ categoryCount(cat.key) }}</text>
            </view>
          </view>
        </view>

        <!-- 右侧动作 -->
        <scroll-view class="drawer-action-scroll" scroll-y>
          <view class="drawer-action-grid">
            <view
              v-for="action in currentActions"
              :key="action.id"
              class="drawer-action-card"
              :class="{ selected: isSelected(action.id) }"
              @tap="toggleSelect(action)"
            >
              <image
                class="drawer-action-image"
                :src="action.image"
                mode="aspectFill"
              />
              <text class="drawer-action-name">{{ action.name }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 底部完成按钮 -->
      <view class="drawer-bottom">
        <text class="drawer-bottom-text">
          {{ totalSelected > 0 ? `已选择 ${totalSelected} 个动作` : '请选择动作' }}
        </text>

        <view
          class="drawer-bottom-btn"
          :class="{ disabled: totalSelected === 0 }"
          @tap="confirm"
        >
          <text>完成{{ totalSelected > 0 ? ` (${totalSelected})` : '' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits } from 'vue'

interface RawAction {
  id: string
  name: string
  image: string
  category: string
}

const props = defineProps<{
  modelValue: boolean
  actions: RawAction[]
}>()

const emit = defineEmits(['update:modelValue', 'confirm'])

/* ------------------ 分类定义 ------------------ */
const categories = ref([
  { key: 'back', label: '背' },
  { key: 'leg', label: '腿' },
  { key: 'shoulder', label: '肩' },
  { key: 'arm', label: '手臂' },
  { key: 'chest', label: '胸' },
])

const activeCategory = ref('back')

/* ------------------ 数据过滤 ------------------ */
const selectedIds = ref<string[]>([])

const currentActions = computed(() =>
  props.actions.filter((a) => a.category === activeCategory.value),
)

const isSelected = (id: string) => selectedIds.value.includes(id)

const toggleSelect = (action: RawAction) => {
  const index = selectedIds.value.indexOf(action.id)
  if (index >= 0) selectedIds.value.splice(index, 1)
  else selectedIds.value.push(action.id)
}

const totalSelected = computed(() => selectedIds.value.length)

const categoryCount = (cat: string) =>
  props.actions.filter(
    (a) => a.category === cat && selectedIds.value.includes(a.id),
  ).length

/* ------------------ 关闭 & 完成 ------------------ */
const close = () => {
  emit('update:modelValue', false)
}

const confirm = () => {
  if (totalSelected.value === 0) return
  const selectedItems = props.actions.filter((a) =>
    selectedIds.value.includes(a.id),
  )
  emit('confirm', selectedItems)
  // 清空选择
  selectedIds.value = []
  close()
}
</script>

<style scoped>
/* 半透明背景 */
.drawer-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 2000;
}

/* 面板：加滑上来的动画 */
.drawer-panel {
  width: 100%;
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  animation: drawer-slide-up 0.25s ease-out;
}

/* 底部滑上来动画 */
@keyframes drawer-slide-up {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* 顶部区域 */
.drawer-header {
  height: 88rpx;
  padding: 0 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-back {
  font-size: 28rpx;
  color: #333;
}

.drawer-title {
  font-size: 32rpx;
  font-weight: 600;
}

/* 右上角占位，让标题保持居中位置 */
.drawer-header-placeholder {
  width: 80rpx;
}

/* 主体布局 */
.drawer-body {
  flex: 1;
  display: flex;
}

/* 左侧导航 */
.drawer-category-list {
  width: 160rpx;
  border-right: 1rpx solid #e6e6e6;
}

/* 左侧每一项：要支持左边竖条，所以 position: relative */
.drawer-category-item {
  position: relative;
  padding: 20rpx 10rpx 20rpx 20rpx;
  font-size: 28rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #666;
}

/* 文字单独加个类，方便以后控制 */
.drawer-category-text {
  flex: 1;
}

/* 选中状态：文字加粗，颜色加深 */
.drawer-category-item.active {
  color: #000;
  font-weight: 700;
}

/* 选中状态的左侧黑色竖条 */
.drawer-category-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 16rpx;
  bottom: 16rpx;
  width: 6rpx;
  border-radius: 999rpx;
  background-color: #000;
}

/* 分类右侧的数量圆圈 */
.drawer-category-badge {
  width: 34rpx;
  height: 34rpx;
  background: #000;
  border-radius: 50%;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 右侧动作网格 */
.drawer-action-scroll {
  flex: 1;
  padding: 20rpx;
}

.drawer-action-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

/* 一行两个：用 48% + gap 差不多刚好 */
.drawer-action-card {
  width: 48%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 16rpx;
  text-align: center;
  border: 2rpx solid transparent;
  box-sizing: border-box;
}

.drawer-action-card.selected {
  border-color: #000;
}

.drawer-action-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid black;
}

.drawer-action-name {
  margin-top: 10rpx;
  font-size: 26rpx;
}

/* 底部栏 */
.drawer-bottom {
  height: 100rpx;
  padding: 0 20rpx;
  background: #fff;
  border-top: 1rpx solid #ddd;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-bottom-text {
  font-size: 26rpx;
}

.drawer-bottom-btn {
  background: #000;
  color: white;
  border-radius: 999rpx;
  padding: 16rpx 40rpx;
  font-size: 28rpx;
}

.drawer-bottom-btn.disabled {
  background: #aaa;
}
</style>
