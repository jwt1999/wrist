<template>
  <view v-if="is_quick_login" class="login-container">
    <view class="logo">
      <image
        class="logo_img"
        src="/static/logo.png"
        alt="Logo"
        style="width: 100rpx; height: 100rpx"
      />
    </view>
    <view class="login">
      <button class="login-btn">
        <text>手机号快捷登录</text>
      </button>
    </view>
    <view class="extra">
      <view class="other_login_line">
        <view class="line"></view>
        <text>其他登陆方式</text>
        <view class="line"></view>
      </view>
      <view class="other_login">
        <view class="other_login_box">
          <image @tap="other_login" class="phone_icon" src="/static/phone.png" />
          <text>其他登陆</text>
        </view>
      </view>
    </view>
  </view>
  <view class="other_login_container" v-else>
    <view>
      <view class="back_buttom" @tap="backTo"><text class="iconfont icon-a-huaban1fuben44 arrow"> </text></view>
    </view>
    <view class="welcome_title">Welcome Back!!</view>
    <view>
      <view class="input-group">
        <view class="pwd_box">
          <input
            class="uni-input input_box"
            placeholder="请输入账号"
            @focus="onFocus"
            @blur="onBlur"
            :class="{ focused: isFocused }"
          />
        </view>
      </view>
      <view class="input-group">
        <view class="pwd_box">
          <input
            class="uni-input input_box"
            placeholder="请输入密码"
            :password="showPassword"
            @focus="onFocusPwd"
            @blur="onBlurPwd"
            ref="pwdInput"
            :focus="isFocusedPwd"
            :class="{ focused: isFocusedPwd }"
          />
          <view class="pwd-icon" @tap="changePassword">
            <text
              :class="[showPassword ? 'iconfont icon-mimakejian' : 'iconfont icon-mimabukejian']"
            ></text>
          </view>
        </view>
      </view>
      <view>
        <text class="recovery">Recovery Password</text>
      </view>
      <view class="login_btn_box">
        <button class="login_btn">
          <text>登录</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const is_quick_login = ref(true)
const showPassword = ref(true)
const isFocused = ref(false)
const isFocusedPwd = ref(false)
const pwdInput = ref<HTMLInputElement | null>(null)

const onFocusPwd = () => {
  isFocusedPwd.value = true
}
const onBlurPwd = () => {
  isFocusedPwd.value = false
}
const onFocus = () => {
  isFocused.value = true
}
const onBlur = () => {
  isFocused.value = false
}
const changePassword = () => {
  showPassword.value = !showPassword.value
  isFocusedPwd.value = true
}
const other_login = () => {
  is_quick_login.value = false
}
const backTo = () => {
  is_quick_login.value = true
  showPassword.value = true
}
</script>

<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx;
}
.input-group {
  margin-bottom: 30rpx;
}
.logo {
  height: 50vh;
}

.logo_img {
  margin-top: 25vh;
}
input {
  width: 100%;
  padding: 20rpx;
  border: 1px solid #ccc;
  border-radius: 8rpx;
}

.login {
  display: flex;
  align-items: center;
  height: 10vh;
}
.login-btn {
  width: 450rpx;
  height: 80rpx;
  font-size: 24rpx;
  border-radius: 40rpx;
  line-height: 80rpx;
  background: black;
  color: #fff;
  border: none;
}
.other_login_line {
  display: flex;
  color: #888888;
  font-size: 26rpx;
  height: 5vh;
  align-items: center;
}
.line {
  margin: 0 10rpx;
  width: 80rpx;
  height: 1rpx;
  background-color: #ccc;
}

.other_login {
  position: relative;
  height: 30vh;
  font-size: 24rpx;
}
.other_login_box {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.phone_icon {
  margin-top: 20rpx;
  width: 80rpx;
  height: 80rpx;
  margin-bottom: 20rpx;
}

.welcome_title {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56rpx;
  font-weight: bold;
  text-align: center;
  height: 23vh;
}

.input-group {
  display: flex;
  justify-content: center;
}
.pwd_box {
  position: relative;
  width: 100%;
  height: 120rpx;
}
.input_box {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 48rpx;
  box-sizing: border-box; /* ✅ padding 算在 width 内 */
  background-color: #f0f0f0;
  padding: 0 90rpx 0 48rpx;
  border: none;
}

.pwd-icon {
  display: flex;
  align-items: center;
  height: 100%;
  position: absolute;
  right: 50rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 32rpx;
}

.input_box.focused {
  border: 2rpx solid black;
}

.recovery {
  font-size: 24rpx;
  color: #ea1763;
  text-align: right;
  margin-bottom: 40rpx;
  display: block;
  text-decoration: underline;
}

.other_login_container {
  padding: 30rpx 48rpx;
}

.back_buttom {
  width: 120rpx;
  height: 120rpx;
  border-radius: 48rpx;
  border: 1rpx solid #d9d9d9;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arrow{
    font-size: 50rpx;
    font-weight: bold;
}

.login_btn {
  width: 100%;
  height: 120rpx;
  font-size: 24rpx;
  border-radius: 48rpx;
  line-height: 120rpx;
  background: black;
  color: #fff;
  border: none;
}

.login_btn_box {
  margin-top: 10vh;
}

</style>
