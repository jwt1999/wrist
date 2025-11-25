<template>
  <view
    class="drawer-container"
    :style="isExpanded ? { paddingTop: safeAreaInsets?.top + safeAreaInsets.height + 'px' } : {}"
    catchtouchmove
    :class="{ expanded: isExpanded }"
    @touchstart="onTouchStart"
    @touchmove="onTouchMove"
    @touchend="onTouchEnd"
  >
    <!-- 顶部搜索框 -->
    <view class="search-header">
      <view class="iconfont icon-sousuo search_icon"></view>
      <input
        :adjust-position="false"
        class="search-input"
        v-model="keyword"
        placeholder="搜索地点"
        @focus="expandDrawer"
        @input="onSearch"
      />
    </view>

    <!-- 内容区域 -->
    <scroll-view v-if="isExpanded" ref="drawerBodyRef" class="drawer-body" scroll-y>
      <view class="drawer-body-padding" v-if="!keyword">
        <text class="section-title">最近搜索</text>
        <view v-for="(item, index) in (recentSearch || [])" :key="index" class="recent-item">
          {{ item }}
        </view>
      </view>

      <view class="drawer-body-padding" v-else>
        <text class="section-title">搜索结果</text>
        <view
          v-for="(item, index) in (searchResults || [])"
          :key="index"
          class="result-item"
          @click="selectItem(item)"
        >
          <view class="result_left">
            <view class="result_title"
              ><text class="iconfont icon-dingwei result_location_icon"></text
              ><view style="white-space: nowrap;font-weight: bold; overflow: hidden; text-overflow: ellipsis">{{
                item.title
              }}</view></view
            >
            <view
              style="
                font-size: 26rpx;
                color: #888888;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              ><text>{{ item.category }}</text
              ><text style="margin-left: 30rpx">{{ item.address }}</text></view
            >
          </view>
          <view class="result_right"
            ><view
              ><text
                style="color: #888888; font-size: 52rpx"
                class="iconfont icon-luxian"
              ></text></view
            ><view style="margin-top: 15rpx; font-size: 26rpx; color: #888888">
              {{ formatDistance(item.distance) }}
            </view></view
          >
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { searchPOI } from '@/services/mapService'

const keyword = ref('')
const isExpanded = ref(false)
const recentSearch = ref(['天安门', '故宫', '上海外滩', '深圳湾公园'])
const myLocation = ref({ latitude: 31.2304, longitude: 121.4737 })

const emit = defineEmits(['markers'])

const formatDistance = (distance?: number) => {
  if (typeof distance !== 'number') return '路线'
  if (distance < 1000) {
    return `${Math.round(distance)} m`
  } else if (distance < 100000) {
    return `${(distance / 1000).toFixed(1)} km`
  } else {
    return '路线'
  }
}

const allData = [
  '天安门',
  '天府广场',
  '天津大学',
  '深圳湾',
  '深圳湾公园',
  '上海外滩',
  '广州塔',
  '广州白云山',
  '北京大学',
  '北京西站',
]

interface POIItem {
  title: string
  address: string
  category: string
  location: {
    lat: number
    lng: number
  }
  distance?: number
}

const searchResults = ref<POIItem[]>([])

// 点击输入框展开
const expandDrawer = () => {
  isExpanded.value = true
}

let searchTimer: any = null

const onSearch = (e: any) => {
  const value = e.detail.value.trim()
  if (!value) {
    searchResults.value = []
    return
  }

  // 把异步逻辑单独放一个函数
  doSearch()
}
// 模糊匹配
const doSearch = async () => {
  const value = keyword.value.trim()
  if (!value) {
    searchResults.value = []
    return
  }

  // 防抖 300ms
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(async () => {
    try {
      const res: any = await searchPOI(value, myLocation.value)
      console.log('腾讯地图返回：', res)

      // 添加防护：确保 res 是数组
      if (Array.isArray(res)) {
        searchResults.value = res.map((item: any) => ({
          title: item.title,
          address: item.address,
          category: item.category ? item.category.split(':').pop() : '未知',
          location: item.location,
          distance: item.distance,
        }))
      } else {
        console.warn('搜索结果格式错误:', res)
        searchResults.value = []
      }
      console.log('搜索结果：', searchResults.value)
    } catch (err) {
      console.error(err)
      searchResults.value = []
    }
  }, 300)
}

// 选择项
const selectItem = (item: POIItem) => {
  //   keyword.value = item.title
  //   recentSearch.value.unshift(item.title)
  //   isExpanded.value = false
  console.log('选择了：', item)
  emit('markers', item)
}

// 滑动收起
let startY = 0
const drawerBodyRef = ref<any>(null)
let startScrollTop = 0

const onTouchStart = (e: any) => {
  startY = e.touches[0].clientY
  startScrollTop = drawerBodyRef.value?.scrollTop || 0
}

const onTouchMove = (e: any) => {}

const onTouchEnd = (e: any) => {
  const endY = e.changedTouches[0].clientY
  const distance = endY - startY
  if (distance > 100) {
    isExpanded.value = false
    keyword.value = ''
  }
  if (distance < -80 && !isExpanded.value) {
    isExpanded.value = true
  }
}

const safeAreaInsets = wx.getMenuButtonBoundingClientRect()
</script>

<style scoped>
.drawer-container {
  position: fixed;
  bottom: 170rpx;
  left: 0;
  right: 0;
  height: 120rpx;
  background: transparent;
  border-radius: 60rpx;
  box-shadow: 0 -4rpx 10rpx rgba(0, 0, 0, 0.1);
  transition: height 0.3s;
  overflow: hidden;
  z-index: 10002;
}

.drawer-container.expanded {
  height: calc(100vh - 150rpx);
  bottom: 150rpx;
  border-radius: 0;
  background-color: #fbf6f6;
  box-sizing: border-box;
}

.search-header {
  margin-left: 30rpx;
  margin-right: 30rpx;
  background-color: #fff;
  padding: 20rpx 20rpx;
  box-sizing: border-box;
  box-sizing: border-box;
  height: 100rpx;
  display: flex;
  align-items: center;
  border-radius: 20rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.15), 0 5rpx 10rpx rgba(0, 0, 0, 0.1);
  /* padding: 10px 20px; */
}

.search-input {
  width: 100%;
  background: #fff;
  border-radius: 40rpx;
  box-sizing: border-box;
  height: 5vh;
  padding: 0 20rpx 0 70rpx;
}

.drawer-body {
  box-sizing: border-box;
  height: calc(100% - 120rpx);
  background-color: transparent;
  padding-top: 20rpx;
}

.drawer-body-padding {
  margin-left: 30rpx;
  margin-right: 30rpx;
  background-color: white;
  padding: 20rpx;
  box-sizing: border-box;
  min-height: 100%; /* 关键：内容少时填满scroll-view */
  border-radius: 15rpx; /* 可选 */
}

.section-title {
  font-size: 28rpx;
  color: #999;
  margin-bottom: 10px;
}

.recent-item,
.result-item {
  padding: 30rpx 0 15rpx 0;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
}

.result_left {
  position: relative;
  padding-left: 32rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result_title {
  line-height: 38rpx;
  height: 38rpx;
  margin-bottom: 20rpx;
}

.result_location_icon {
  position: absolute;
  left: -5rpx;
}

.recent-item:active,
.result-item:active {
  background-color: #f5f5f5;
}

.result_right {
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  width: 150rpx;
  flex-shrink: 0; /* ✅ 防止被挤压 */
}

.search_icon {
  position: absolute;
  left: 60rpx;
  font-size: 32rpx;
  color: #888888;
}
</style>
