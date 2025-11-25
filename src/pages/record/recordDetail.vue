<template>
  <view class="page-container">
    
    <view v-if="!record" class="loading-state">
      <text>Loading data...</text>
    </view>

    <scroll-view scroll-y class="content-scroll" v-else>
      
      <view class="header-section">
        <text class="detail-title">{{ record.title }}</text>
        <view class="detail-meta">
          <text class="date">{{ record.date }}</text>
          <text class="divider">|</text>
          <text class="time">{{ record.startTime }} - {{ record.endTime }}</text>
        </view>
        <view class="tag-row">
          <text class="tag">{{ record.type }}</text>
          <text class="tag outline" v-if="record.feeling">{{ record.feeling }}</text>
        </view>
      </view>

      <view class="stats-grid">
        <view class="stat-box">
          <text class="label">DURATION</text>
          <view class="value-group">
            <text class="num">{{ record.duration }}</text>
            <text class="unit">min</text>
          </view>
        </view>
        <view class="stat-box">
          <text class="label">CALORIES</text>
          <view class="value-group">
            <text class="num">{{ record.calories }}</text>
            <text class="unit">kcal</text>
          </view>
        </view>
        <view class="stat-box">
          <text class="label">AVG HR</text>
          <view class="value-group">
            <text class="num">{{ record.avgHeartRate }}</text>
            <text class="unit">bpm</text>
          </view>
        </view>
      </view>

      <view class="section-card">
        <view class="section-header">
          <text class="section-title">Heart Rate Zones</text>
          <text class="section-subtitle">Intensity Distribution</text>
        </view>
        
        <view class="hr-chart">
          <view class="zone-row" v-for="(zone, index) in record.hrZones" :key="index">
            <text class="zone-name">{{ zone.name }}</text>
            <view class="bar-container">
              <view 
                class="bar-fill" 
                :style="{ width: zone.percent + '%', opacity: 0.2 + (index * 0.2) }"
              ></view>
            </view>
            <text class="zone-val">{{ zone.percent }}%</text>
          </view>
        </view>
      </view>

      <view class="section-card">
        <view class="section-header">
          <text class="section-title">Metrics</text>
        </view>
        <view class="metrics-list">
          <view class="metric-item">
            <text class="m-label">Max Heart Rate</text>
            <text class="m-value">{{ record.maxHeartRate }} <text class="u">bpm</text></text>
          </view>
          <view class="metric-item">
            <text class="m-label">Total Volume</text>
            <text class="m-value">{{ record.volume }} <text class="u">kg</text></text>
          </view>
          <view class="metric-item">
            <text class="m-label">Sets Completed</text>
            <text class="m-value">{{ record.sets }}</text>
          </view>
           <view class="metric-item">
            <text class="m-label">Rest Time</text>
            <text class="m-value">{{ record.restTime }} <text class="u">min</text></text>
          </view>
        </view>
      </view>

      <view class="section-card">
        <view class="section-header">
          <text class="section-title">Notes</text>
        </view>
        <view class="notes-box">
          <text>{{ record.notes || 'No notes added.' }}</text>
        </view>
      </view>

      <view style="height: 60rpx;"></view>
    </scroll-view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { ref } from 'vue';

const record = ref(null);

// Generate dummy data based on ID
const fetchDetail = (id) => {
  // Simulate API delay
  setTimeout(() => {
    record.value = {
      id: id,
      title: 'Chest Hypertrophy',
      date: '2023-10-24',
      startTime: '18:30',
      endTime: '19:15',
      duration: 45,
      calories: 320,
      type: 'Strength',
      feeling: 'Excellent', // Mood/Feeling tag
      avgHeartRate: 135,
      maxHeartRate: 168,
      volume: 4500, // Total weight lifted
      sets: 18,
      restTime: 12,
      // Data for the chart
      hrZones: [
        { name: 'Warm Up', percent: 15 },
        { name: 'Fat Burn', percent: 30 },
        { name: 'Cardio', percent: 40 },
        { name: 'Peak', percent: 15 },
      ],
      notes: 'Focus on eccentric movement today. Increased weight on bench press by 5kg. Felt strong energy levels.',
    };
  }, 500);
};

onLoad((options) => {
  if (options.id) {
    fetchDetail(options.id);
  }
});
</script>

<style lang="scss" scoped>
/* Theme: Monochrome (Black, White, Grey) */

.page-container {
  background-color: #F8F8F8;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
  color: #999;
  font-size: 28rpx;
}

.content-scroll {
  flex: 1;
}

/* 1. Header */
.header-section {
  background-color: #FFF;
  padding: 40rpx 40rpx 30rpx;
  margin-bottom: 20rpx;
  border-bottom: 1px solid #EEE;

  .detail-title {
    font-size: 48rpx;
    font-weight: 800;
    color: #000;
    line-height: 1.2;
    margin-bottom: 16rpx;
    display: block;
  }

  .detail-meta {
    display: flex;
    align-items: center;
    color: #666;
    font-size: 26rpx;
    margin-bottom: 24rpx;

    .divider {
      margin: 0 16rpx;
      color: #DDD;
      font-size: 20rpx;
    }
  }

  .tag-row {
    display: flex;
    gap: 16rpx;

    .tag {
      font-size: 22rpx;
      padding: 6rpx 16rpx;
      background-color: #000;
      color: #FFF;
      border-radius: 4rpx;
      font-weight: 600;
      text-transform: uppercase;

      &.outline {
        background-color: transparent;
        border: 1px solid #000;
        color: #000;
      }
    }
  }
}

/* 2. Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;

  .stat-box {
    background-color: #FFF;
    padding: 30rpx 20rpx;
    border-radius: 12rpx;
    text-align: center;
    box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.03);
    border: 1px solid #EEE;

    .label {
      display: block;
      font-size: 20rpx;
      color: #999;
      margin-bottom: 10rpx;
      letter-spacing: 1px;
    }

    .value-group {
      display: flex;
      justify-content: center;
      align-items: baseline;
      
      .num {
        font-size: 40rpx;
        font-weight: 800;
        color: #000;
      }
      .unit {
        font-size: 20rpx;
        color: #666;
        margin-left: 4rpx;
      }
    }
  }
}

/* Common Card Style */
.section-card {
  background-color: #FFF;
  margin: 0 30rpx 30rpx;
  padding: 40rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.03);
  border: 1px solid #EEE;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 30rpx;
    padding-bottom: 20rpx;
    border-bottom: 1px solid #F5F5F5;

    .section-title {
      font-size: 32rpx;
      font-weight: 700;
      color: #000;
    }
    .section-subtitle {
      font-size: 22rpx;
      color: #999;
    }
  }
}

/* 3. HR Chart */
.hr-chart {
  .zone-row {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    
    &:last-child { margin-bottom: 0; }

    .zone-name {
      width: 140rpx;
      font-size: 24rpx;
      color: #666;
    }

    .bar-container {
      flex: 1;
      height: 16rpx;
      background-color: #F5F5F5;
      border-radius: 8rpx;
      overflow: hidden;
      margin: 0 20rpx;

      .bar-fill {
        height: 100%;
        background-color: #000;
        border-radius: 8rpx;
      }
    }

    .zone-val {
      width: 60rpx;
      text-align: right;
      font-size: 24rpx;
      font-weight: 600;
      color: #000;
    }
  }
}

/* 4. Metrics List */
.metrics-list {
  .metric-item {
    display: flex;
    justify-content: space-between;
    padding: 24rpx 0;
    border-bottom: 1px dashed #EEE;

    &:last-child { border-bottom: none; padding-bottom: 0; }
    &:first-child { padding-top: 0; }

    .m-label {
      font-size: 28rpx;
      color: #555;
    }
    .m-value {
      font-size: 28rpx;
      font-weight: 600;
      color: #000;
      
      .u {
        font-size: 22rpx;
        color: #999;
        font-weight: normal;
        margin-left: 4rpx;
      }
    }
  }
}

/* 5. Notes */
.notes-box {
  background-color: #FAFAFA;
  padding: 24rpx;
  border-radius: 8rpx;
  border-left: 6rpx solid #333;
  
  text {
    font-size: 28rpx;
    line-height: 1.6;
    color: #444;
  }
}
</style>