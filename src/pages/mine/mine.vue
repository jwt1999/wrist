<template>
  <view class="page-container">
    
    <scroll-view scroll-y class="content-scroll">
      
      <view class="header-section">
        <view class="user-info">
          <view class="avatar">
            <text class="avatar-text">A</text>
          </view>
          <view class="user-text">
            <text class="username">Alex Runner</text>
            <text class="user-status">Pro Member</text>
          </view>
          <view class="settings-icon" @click="handleEditProfile">
            <text>⚙️</text>
          </view>
        </view>

        <view class="stats-black-card">
          <view class="stat-col">
            <text class="val">124</text>
            <text class="lbl">Workouts</text>
          </view>
          <view class="divider"></view>
          <view class="stat-col">
            <text class="val">4.5k</text>
            <text class="lbl">Minutes</text>
          </view>
          <view class="divider"></view>
          <view class="stat-col">
            <text class="val">12</text>
            <text class="lbl">Streak</text>
          </view>
        </view>
      </view>

      <view class="menu-section">
        
        <view class="menu-group">
          <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">📊</text>
              <text class="label">Body Metrics</text>
            </view>
            <text class="arrow">›</text>
          </view>
          
          <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">🎯</text>
              <text class="label">Goals & Targets</text>
            </view>
            <text class="arrow">›</text>
          </view>

          <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">❤️</text>
              <text class="label">Health Data Sync</text>
            </view>
            <view class="right-tag">On</view>
          </view>
        </view>

        <view class="menu-group">
          <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">🔔</text>
              <text class="label">Notifications</text>
            </view>
            <text class="arrow">›</text>
          </view>
          
          <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">🛡️</text>
              <text class="label">Privacy & Security</text>
            </view>
            <text class="arrow">›</text>
          </view>
          
           <view class="menu-item" hover-class="item-hover">
            <view class="left">
              <text class="icon">❓</text>
              <text class="label">Help & Support</text>
            </view>
            <text class="arrow">›</text>
          </view>
        </view>

        <view class="logout-btn" hover-class="btn-hover" @click="handleLogout">
          <text>Log Out</text>
        </view>
        

      </view>
    </scroll-view>

  </view>
  
  <HmtBottomNav></HmtBottomNav>
</template>

<script setup>
import HmtBottomNav from '@/components/hmtBottomNav.vue';
import { ref } from 'vue';

const handleEditProfile = () => {
  uni.showToast({ title: 'Edit Profile Clicked', icon: 'none' });
};

const handleLogout = () => {
  uni.showModal({
    title: 'Log Out',
    content: 'Are you sure you want to log out?',
    confirmColor: '#000000',
    success: function (res) {
      if (res.confirm) {
        uni.reLaunch({ url: '/pages/login/index' }); // Example redirect
      }
    }
  });
};
</script>

<style lang="scss" scoped>
/* Theme: Monochrome */

.page-container {
  background-color: #F8F8F8;
  height: 90vh; /* Fixed height for layout */
  display: flex;
  flex-direction: column;
}

.content-scroll {
  flex: 1;
  height: 0; /* Ensures scroll works within flex container */
}

/* --- Header Section --- */
.header-section {
  background-color: #FFFFFF;
  padding: 40rpx 40rpx 0;
  border-bottom: 1px solid #F0F0F0;
  margin-bottom: 20rpx;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;

  .avatar {
    width: 100rpx;
    height: 100rpx;
    background-color: #EEE;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 24rpx;
    border: 1px solid #E0E0E0;

    .avatar-text {
      font-size: 40rpx;
      font-weight: bold;
      color: #333;
    }
  }

  .user-text {
    flex: 1;
    .username {
      font-size: 40rpx;
      font-weight: 800;
      color: #000;
      display: block;
      line-height: 1.2;
    }
    .user-status {
      font-size: 24rpx;
      color: #666;
      background-color: #F0F0F0;
      padding: 4rpx 12rpx;
      border-radius: 4rpx;
      display: inline-block;
      margin-top: 8rpx;
      font-weight: 500;
    }
  }

  .settings-icon {
    padding: 10rpx;
    opacity: 0.5;
  }
}

/* The Black Card (Dashboard) */
.stats-black-card {
  background-color: #111111;
  border-radius: 16rpx 16rpx 0 0; /* Rounded top only, or full rounded if margin added */
  padding: 40rpx 20rpx;
  display: flex;
  justify-content: space-around;
  align-items: center;
  color: #FFF;
  box-shadow: 0 10rpx 20rpx rgba(0,0,0,0.1);
  margin-top: 20rpx;

  .stat-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .val {
      font-size: 44rpx;
      font-weight: 800;
      margin-bottom: 6rpx;
      letter-spacing: 1px;
    }
    .lbl {
      font-size: 20rpx;
      color: #888;
      text-transform: uppercase;
    }
  }

  .divider {
    width: 1px;
    height: 40rpx;
    background-color: #333;
  }
}

/* --- Menu Section --- */
.menu-section {
  padding: 30rpx;
}

.menu-group {
  background-color: #FFFFFF;
  border-radius: 12rpx;
  overflow: hidden; /* For border radius on child items */
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.02);
  border: 1px solid #EEE;

  .menu-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 32rpx;
    border-bottom: 1px solid #F9F9F9;
    background-color: #FFF;
    transition: background-color 0.2s;

    &:last-child {
      border-bottom: none;
    }

    &.item-hover {
      background-color: #F5F5F5;
    }

    .left {
      display: flex;
      align-items: center;
      gap: 20rpx;

      .icon {
        font-size: 32rpx;
        width: 40rpx; 
        text-align: center;
        filter: grayscale(100%); /* Keeps emojis monochrome-ish */
      }
      .label {
        font-size: 30rpx;
        font-weight: 500;
        color: #111;
      }
    }

    .arrow {
      font-size: 36rpx;
      color: #CCC;
      line-height: 1;
      margin-bottom: 4rpx; // visual adjustment
    }

    .right-tag {
      font-size: 24rpx;
      color: #888;
    }
  }
}

/* Logout */
.logout-btn {
  background-color: #FFF;
  border: 1px solid #E0E0E0;
  text-align: center;
  padding: 30rpx;
  border-radius: 12rpx;
  margin-top: 20rpx;
  
  text {
    color: #000;
    font-weight: 600;
    font-size: 30rpx;
  }

  &.btn-hover {
    background-color: #F0F0F0;
  }
}

.version-text {
  text-align: center;
  color: #BBB;
  font-size: 22rpx;
  margin-top: 40rpx;
  margin-bottom: 40rpx;
}
</style>