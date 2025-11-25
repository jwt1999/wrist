<template>
  <view class="page-container">
    
    <view class="filter-header">
      <view class="date-picker-group">
        <picker mode="date" :value="startDate" @change="bindStartDateChange">
          <view class="picker-box">
            <text v-if="startDate" class="date-text">{{ startDate }}</text>
            <text v-else class="placeholder">Start Date</text>
            <text class="icon-arrow">▼</text> 
          </view>
        </picker>
        <text class="separator">to</text>
        <picker mode="date" :value="endDate" @change="bindEndDateChange">
          <view class="picker-box">
            <text v-if="endDate" class="date-text">{{ endDate }}</text>
            <text v-else class="placeholder">End Date</text>
            <text class="icon-arrow">▼</text>
          </view>
        </picker>
      </view>
      
      <view class="btn-group">
        <button class="filter-btn" hover-class="btn-hover" @tap="filterRecords">Filter</button>
        <button class="reset-btn" hover-class="btn-hover" @tap="resetFilter">Reset</button>
      </view>
    </view>

    <scroll-view scroll-y class="list-container">
      <block v-if="displayList.length > 0">
        <view 
          class="record-card" 
          v-for="(item, index) in displayList" 
          :key="item.id"
          @tap="goToDetail(item.id)"
        >
          <view class="card-header">
            <text class="record-date">{{ item.date }}</text>
            <text class="record-time">{{ item.startTime }}</text>
          </view>
          
          <view class="card-body">
            <view class="info-row">
              <view class="main-info">
                <text class="workout-title">{{ item.title }}</text>
              </view>
              <view class="stats">
                <view class="stat-item">
                  <text class="stat-val">{{ item.duration }}</text>
                  <text class="stat-unit">min</text>
                </view>
                <view class="stat-item">
                  <text class="stat-val highlight">{{ item.calories }}</text>
                  <text class="stat-unit">kcal</text>
                </view>
              </view>
            </view>
          </view>
        </view>
        <view style="height: 40rpx;"></view>
      </block>

      <view v-else class="empty-state">
        <text>No records found.</text>
      </view>
    </scroll-view>

  </view>
  
  <HmtBottomNav></HmtBottomNav>
</template>

<script setup>
import HmtBottomNav from '@/components/hmtBottomNav.vue';
import { ref } from 'vue';

// --- State ---
const startDate = ref('');
const endDate = ref('');
const displayList = ref([]);

// Dummy Data
const allRecords = [
  { id: 101, date: '2023-10-24', startTime: '18:30', title: 'Chest Hypertrophy', type: 'Strength', duration: 45, calories: 320 },
  { id: 102, date: '2023-10-25', startTime: '07:00', title: 'Morning Run', type: 'Cardio', duration: 30, calories: 280 },
  { id: 103, date: '2023-10-26', startTime: '19:00', title: 'HIIT Burn', type: 'Cardio', duration: 25, calories: 350 },
  { id: 104, date: '2023-11-01', startTime: '20:00', title: 'Evening Yoga', type: 'Recovery', duration: 60, calories: 120 },
  { id: 105, date: '2023-11-02', startTime: '18:00', title: 'Back Workout', type: 'Strength', duration: 50, calories: 340 },
  { id: 106, date: '2023-11-03', startTime: '18:00', title: 'Leg Day', type: 'Strength', duration: 60, calories: 400 },
  { id: 107, date: '2023-11-04', startTime: '12:00', title: 'Swimming', type: 'Cardio', duration: 40, calories: 300 },
];

displayList.value = [...allRecords];

// --- Methods ---
const bindStartDateChange = (e) => { startDate.value = e.detail.value; };
const bindEndDateChange = (e) => { endDate.value = e.detail.value; };

const filterRecords = () => {
  if (!startDate.value && !endDate.value) {
    uni.showToast({ title: 'Select range', icon: 'none' });
    return;
  }
  displayList.value = allRecords.filter(item => {
    let isAfterStart = startDate.value ? item.date >= startDate.value : true;
    let isBeforeEnd = endDate.value ? item.date <= endDate.value : true;
    return isAfterStart && isBeforeEnd;
  });
  uni.showToast({ title: `${displayList.value.length} Found`, icon: 'none' });
};

const resetFilter = () => {
  startDate.value = '';
  endDate.value = '';
  displayList.value = [...allRecords];
};

const goToDetail = (id) => {
  uni.navigateTo({ url: `/pages/record/recordDetail?id=${id}` });
};
</script>

<style lang="scss" scoped>
/* Theme: Monochrome / Minimalist */

.page-container {
  background-color: #F8F8F8;
  /* 关键修改：固定高度 90vh，使用 flex column 布局 */
  height: 90vh; 
  display: flex;
  flex-direction: column;
  overflow: hidden; /* 防止整体页面滚动，只让 scroll-view 滚动 */
}

/* --- Header --- */
.filter-header {
  background-color: #FFFFFF;
  padding: 24rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #E0E0E0;
  /* 关键修改：移除 sticky 和 top，因为它现在是 flex 容器的第一个元素，自然在顶部 */
  flex-shrink: 0; /* 防止头部被压缩 */
}

.date-picker-group {
  display: flex;
  align-items: center;
  flex: 1;
}

.picker-box {
  background-color: #F0F0F0;
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 160rpx;
  
  .placeholder { color: #999; }
  .date-text { font-weight: 500; }
  .icon-arrow { font-size: 16rpx; color: #999; margin-left: 10rpx; }
}

.separator { margin: 0 16rpx; color: #333; font-size: 24rpx; font-weight: bold; }

.btn-group {
  margin-left: 20rpx;
  display: flex;
  gap: 16rpx;
  
  button {
    margin: 0;
    font-size: 24rpx;
    padding: 0 24rpx;
    height: 60rpx;
    line-height: 60rpx;
    border-radius: 8rpx;
    font-weight: 600;
    
    &.filter-btn { background-color: #000; color: #FFF; border: 1px solid #000; }
    &.reset-btn { background-color: #FFF; color: #000; border: 1px solid #E0E0E0; }
    &.btn-hover { opacity: 0.7; }
  }
}

/* --- List --- */
.list-container {
  /* 关键修改：flex: 1 自动占满剩余空间 */
  flex: 1;
  /* 关键修改：height: 0 确保 scroll-view 在 flex 容器内正确计算高度 */
  height: 0; 
  padding: 30rpx;
  box-sizing: border-box;
}

.record-card {
  background-color: #FFFFFF;
  border-radius: 12rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.03); 
  border: 1px solid #EEEEEE;
  transition: all 0.2s;

  &:active { background-color: #FAFAFA; transform: scale(0.99); }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;
    padding-bottom: 16rpx;
    border-bottom: 1px solid #F0F0F0;
    
    .record-date { font-weight: 700; font-size: 32rpx; color: #000; letter-spacing: -0.5px; }
    .record-time { font-size: 26rpx; color: #888; font-family: monospace; }
  }

  .card-body {
    .info-row { display: flex; justify-content: space-between; align-items: flex-start; }
    
    .main-info {
      display: flex;
      flex-direction: column;
      gap: 8rpx;
      
      .workout-title { font-size: 34rpx; font-weight: 600; color: #1a1a1a; }
   
    }

    .stats {
      display: flex; gap: 40rpx;
      .stat-item {
        display: flex; flex-direction: column; align-items: flex-end;
        .stat-val { font-size: 40rpx; font-weight: 700; color: #000; line-height: 1; margin-bottom: 4rpx; }
        .stat-unit { font-size: 20rpx; color: #999; text-transform: uppercase; }
      }
    }
  }
}

.empty-state { text-align: center; margin-top: 120rpx; color: #AAA; font-size: 28rpx; }
</style>