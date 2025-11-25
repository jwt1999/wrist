<template>
  <view class="bottom-nav">
    <view
      v-for="(item, index) in (navList || [])"
      :key="index"
      class="nav-item"
      :class="{ active: tabStore.current === index }"
      @tap="switchTab(index, item.pagePath)"
    >
    <div class="icon-border">
      <text :class="['iconfont', item.icon]" />

    </div>
      <text class="nav-text">{{ item.text }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTabStore } from '@/stores/modules/tab'
const tabStore = useTabStore()

const switchTab = (index: number, path: string) => {
  tabStore.setCurrent(index) // 更新全局 current
  uni.switchTab({ url: path })
}

const props = defineProps({
  current: {
    type: Number,
    default: 0
  }
})


// 图标和路由配置
const navList = ref([
  {
    text: 'Home',
    icon: 'icon-home2',
    pagePath: '/pages/index/index'
  },
  {
    text: 'Plan',
    icon: 'icon-clender',
    pagePath: '/pages/training_plan/trainingPlan'
  },
  {
    text: 'Record',
    icon: 'icon-ico_orderDetails',
    pagePath: '/pages/record/recordList'
  },
  {
    text: 'Mine',
    icon: 'icon-icon_mine',
    pagePath: '/pages/mine/mine'
  }
])


</script>

<style scoped>

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 10vh;
  background-color: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 999;
}

.icon-border{
  border: #cbcbcb 1px solid;
  border-radius: 5px;
  width: 80rpx;
  height: 5vh;
  display: flex;             
  align-items: center;       
  justify-content: center; 
}
.nav-item {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #cbcbcb;
  font-size: 22rpx;
}

.iconfont {
  font-size: 46rpx;
  line-height: 1;
  margin-bottom: 4rpx;
}

.active .icon-border {
  border-color: black !important;
}

.active {
  color: black;
}
</style>
