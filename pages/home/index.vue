<template>
  <view class="auth-page">
    <!-- Logo区域 -->
    <view class="logo-section">
      <image
        v-if="!logoError"
        src="/static/logo.png"
        mode="aspectFit"
        class="logo"
        @error="handleLogoError"
      ></image>
      <view v-else class="logo logo-placeholder">
        <text class="logo-text">飞猪</text>
      </view>
      <text class="brand-name">飞猪优选</text>
      <text class="brand-slogan">发现优质好物，享受品质生活</text>
      
      <!-- 社交证明 -->
      <view class="social-proof" v-if="!isLoggedIn">
        <view class="proof-item">
          <u-icon name="account-fill" size="24" color="#ffd300"></u-icon>
          <text class="proof-text">10万+ 用户</text>
        </view>
        <view class="proof-item">
          <u-icon name="star-fill" size="24" color="#ffd300"></u-icon>
          <text class="proof-text">4.8分好评</text>
        </view>
      </view>
    </view>

    <!-- 登录权益说明（可折叠） -->
    <view class="benefits-section" v-if="!isLoggedIn">
      <view class="benefits-header" @click="toggleBenefits">
        <view class="benefits-title">
          登录后享受以下权益
          <text class="benefits-badge">新用户专享</text>
        </view>
        <u-icon 
          :name="benefitsExpanded ? 'arrow-up' : 'arrow-down'" 
          size="28" 
          color="#909399"
        ></u-icon>
      </view>
      <view class="benefits-content" v-show="benefitsExpanded">
        <view class="benefits-list">
          <view class="benefit-item highlight">
            <u-icon name="gift-fill" size="32" color="#ff6b6b"></u-icon>
            <view class="benefit-content">
              <text class="benefit-text">新用户专享</text>
              <text class="benefit-desc">注册即送 50元优惠券</text>
            </view>
          </view>
          <view class="benefit-item">
            <u-icon name="order" size="32" color="#ffd300"></u-icon>
            <view class="benefit-content">
              <text class="benefit-text">查看订单</text>
              <text class="benefit-desc">实时查看订单状态</text>
            </view>
          </view>
          <view class="benefit-item">
            <u-icon name="coupon-fill" size="32" color="#ffd300"></u-icon>
            <view class="benefit-content">
              <text class="benefit-text">优惠券</text>
              <text class="benefit-desc">领取专属优惠券</text>
            </view>
          </view>
          <view class="benefit-item">
            <u-icon name="map-fill" size="32" color="#ffd300"></u-icon>
            <view class="benefit-content">
              <text class="benefit-text">地址管理</text>
              <text class="benefit-desc">管理收货地址</text>
            </view>
          </view>
        </view>
        <view class="benefits-tip">
          <u-icon name="clock-fill" size="20" color="#ff6b6b"></u-icon>
          <text class="tip-text">限时福利：前1000名注册用户额外赠送100积分</text>
        </view>
      </view>
    </view>

    <!-- 授权说明（可折叠） -->
    <view class="auth-description">
      <view class="auth-header" @click="toggleAuthDesc">
        <view class="desc-title">授权说明</view>
        <u-icon 
          :name="authDescExpanded ? 'arrow-up' : 'arrow-down'" 
          size="28" 
          color="#909399"
        ></u-icon>
      </view>
      <view class="auth-content" v-show="authDescExpanded">
        <view class="permission-list">
          <view class="permission-item">
            <u-icon name="checkbox-mark" size="32" color="#07c160"></u-icon>
            <view class="permission-content">
              <text class="permission-text">头像和昵称</text>
              <text class="permission-desc">用于个性化展示</text>
            </view>
          </view>
          <view class="permission-item">
            <u-icon name="checkbox-mark" size="32" color="#07c160"></u-icon>
            <view class="permission-content">
              <text class="permission-text">微信账号信息</text>
              <text class="permission-desc">用于快速登录</text>
            </view>
          </view>
        </view>
        <view class="privacy-note">
          <u-icon name="lock-fill" size="28" color="#909399"></u-icon>
          <text class="privacy-text">我们承诺保护您的隐私安全</text>
        </view>
      </view>
    </view>

    <!-- 登录进度可视化 -->
    <view class="login-progress" v-if="loading && loginStep">
      <view class="progress-bar">
        <view 
          class="progress-fill" 
          :style="{ width: progressPercent + '%' }"
        ></view>
      </view>
      <view class="progress-steps">
        <view 
          class="step-item" 
          :class="{ active: loginStep === 'auth', completed: ['login', 'success'].includes(loginStep) }"
        >
          <view class="step-dot"></view>
          <text class="step-text">获取授权</text>
        </view>
        <view 
          class="step-item" 
          :class="{ active: loginStep === 'login', completed: loginStep === 'success' }"
        >
          <view class="step-dot"></view>
          <text class="step-text">正在登录</text>
        </view>
        <view 
          class="step-item" 
          :class="{ active: loginStep === 'success', completed: loginStep === 'success' }"
        >
          <view class="step-dot"></view>
          <text class="step-text">登录成功</text>
        </view>
      </view>
    </view>

    <!-- 协议确认复选框 -->
    <view class="agreement-checkbox" v-if="!isLoggedIn">
      <u-checkbox 
        v-model="agreed" 
        :checked="agreed"
        shape="circle"
        activeColor="#07c160"
        @change="handleAgreementChange"
      >
        <view class="checkbox-text">
          <text>我已阅读并同意</text>
          <text class="link" @click.stop="goAgreement('user')">《用户协议》</text>
          <text>和</text>
          <text class="link" @click.stop="goAgreement('privacy')">《隐私政策》</text>
        </view>
      </u-checkbox>
    </view>

    <!-- 授权按钮 -->
    <view class="auth-button-wrapper">
      <u-button
        :loading="loading"
        :disabled="loading || !agreed"
        @click="handleWechatAuth"
        :custom-style="authButtonStyle"
        size="large"
        class="auth-button"
      >
        <view class="button-content">
          <u-icon
            v-if="!loading"
            name="weixin-fill"
            size="44"
            color="#fff"
          ></u-icon>
          <text class="button-text">{{ loadingText }}</text>
        </view>
      </u-button>
    </view>

    <!-- 登录成功动画 -->
    <view v-if="showSuccess" class="success-animation" @click="closeSuccess">
      <view class="success-content">
        <view class="success-icon">
          <u-icon name="checkmark-circle-fill" size="120" color="#07c160"></u-icon>
        </view>
        <text class="success-text">登录成功</text>
        <text class="success-desc">欢迎回来！</text>
      </view>
    </view>

    <!-- 游客模式（优化为按钮样式） -->
    <view class="guest-section" v-if="!isLoggedIn">
      <u-button
        @click="goAsGuest"
        :custom-style="guestButtonStyle"
        size="normal"
        plain
        class="guest-button"
      >
        <view class="guest-button-content">
          <u-icon name="eye-fill" size="32" color="#909399"></u-icon>
          <text class="guest-button-text">暂不登录，先逛逛</text>
        </view>
      </u-button>
    </view>

    <!-- 用户协议（底部） -->
    <view class="agreement-section">
      <text class="agreement-text">点击登录即表示同意</text>
      <text class="agreement-link" @click="goAgreement('user')">《用户协议》</text>
      <text class="agreement-text">和</text>
      <text class="agreement-link" @click="goAgreement('privacy')">《隐私政策》</text>
    </view>
  </view>
</template>

<script>
import { mapActions } from 'vuex'

/**
 * @page AuthPage
 * @description 微信授权登录页面,用于获取用户授权并完成登录
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'AuthPage',

  data() {
    return {
      /**
       * 加载状态
       */
      loading: false,

      /**
       * 加载提示文本
       */
      loadingText: '微信授权登录',

      /**
       * Logo加载失败标识
       */
      logoError: false,

      /**
       * 来源页面路径(用于登录成功后跳转)
       */
      fromPage: '',

      /**
       * 登录步骤(用于状态反馈)
       */
      loginStep: '', // 'auth' | 'login' | 'success'

      /**
       * 是否同意协议
       */
      agreed: false,

      /**
       * 权益说明是否展开
       */
      benefitsExpanded: false,

      /**
       * 授权说明是否展开
       */
      authDescExpanded: false,

      /**
       * 是否显示成功动画
       */
      showSuccess: false
    }
  },

  computed: {
    /**
     * 是否已登录
     * @returns {Boolean}
     */
    isLoggedIn() {
      return this.$store.getters['user/isLoggedIn']
    },

    /**
     * 授权按钮样式
     * @description 优化后的按钮样式,包含渐变和阴影效果
     * @returns {Object}
     */
    authButtonStyle() {
      return {
        background: this.agreed 
          ? 'linear-gradient(135deg, #07c160 0%, #06ad56 100%)'
          : 'linear-gradient(135deg, #c0c4cc 0%, #a8abb2 100%)',
        color: '#fff',
        borderRadius: '44rpx',
        height: '88rpx',
        fontSize: '32rpx',
        fontWeight: 'bold',
        boxShadow: this.agreed 
          ? '0 8rpx 24rpx rgba(7, 193, 96, 0.3)'
          : '0 4rpx 12rpx rgba(192, 196, 204, 0.2)',
        transition: 'all 0.3s ease'
      }
    },

    /**
     * 游客按钮样式
     * @returns {Object}
     */
    guestButtonStyle() {
      return {
        borderColor: '#909399',
        color: '#909399',
        borderRadius: '44rpx',
        height: '72rpx',
        fontSize: '28rpx'
      }
    },

    /**
     * 登录进度百分比
     * @returns {Number}
     */
    progressPercent() {
      if (this.loginStep === 'auth') return 33
      if (this.loginStep === 'login') return 66
      if (this.loginStep === 'success') return 100
      return 0
    }
  },

  /**
   * 页面加载
   * @param {Object} options - 页面参数
   */
  onLoad(options) {
    // 记录来源页面
    if (options.from) {
      this.fromPage = decodeURIComponent(options.from)
    }

    // 数据埋点：页面曝光
    this.trackEvent('page_view', {
      page: 'login',
      timestamp: Date.now()
    })

    // 如果已登录,显示提示并跳转
    this.checkLoginStatus()
  },

  methods: {
    ...mapActions('user', ['wxLogin']),

    /**
     * 数据埋点
     * @description 记录用户行为数据（静态模拟方式）
     * @param {String} event - 事件名称
     * @param {Object} data - 事件数据
     */
    trackEvent(event, data = {}) {
      // 静态模拟数据埋点
      const trackData = {
        event,
        ...data,
        timestamp: Date.now(),
        platform: 'uni-app'
      }
      console.log('[数据埋点]', trackData)
      // 实际项目中这里应该调用埋点SDK
      // 例如：uni.reportAnalytics(event, data)
    },

    /**
     * 切换权益说明展开/折叠
     */
    toggleBenefits() {
      this.benefitsExpanded = !this.benefitsExpanded
      this.trackEvent('benefits_toggle', {
        expanded: this.benefitsExpanded
      })
    },

    /**
     * 切换授权说明展开/折叠
     */
    toggleAuthDesc() {
      this.authDescExpanded = !this.authDescExpanded
      this.trackEvent('auth_desc_toggle', {
        expanded: this.authDescExpanded
      })
    },

    /**
     * 处理协议确认变化
     * @param {Boolean} checked - 是否选中
     */
    handleAgreementChange(checked) {
      this.agreed = checked
      this.trackEvent('agreement_change', {
        agreed: checked
      })
    },

    /**
     * 检查登录状态
     * @description 如果已登录,显示提示并自动跳转
     */
    checkLoginStatus() {
      if (this.isLoggedIn) {
        this.$u.toast({ title: '您已登录，正在跳转...', icon: 'success' })
        setTimeout(() => {
          this.redirectAfterLogin()
        }, 500)
      }
    },

    /**
     * 处理微信授权登录
     * @description 调用微信授权接口,获取用户信息并登录,包含分步骤状态反馈
     */
    async handleWechatAuth() {
      // 检查协议确认
      if (!this.agreed) {
        this.$u.toast({ title: '请先阅读并同意用户协议和隐私政策', icon: 'none' })
        return
      }

      // 数据埋点：登录按钮点击
      this.trackEvent('login_button_click', {
        timestamp: Date.now()
      })

      this.loading = true

      try {
        // 步骤1: 获取用户信息授权
        this.loadingText = '正在获取授权...'
        this.loginStep = 'auth'
        this.trackEvent('login_step', { step: 'auth' })
        this.$u.toast({ title: '正在获取授权...', icon: 'loading', duration: 2000 })

        const userProfile = await this.getUserProfile()
        if (!userProfile) {
          this.loading = false
          this.loadingText = '微信授权登录'
          this.loginStep = ''
          return
        }

        // 步骤2: 获取微信登录code
        this.loadingText = '正在登录...'
        this.loginStep = 'login'
        this.trackEvent('login_step', { step: 'login' })
        this.$u.toast({ title: '正在登录...', icon: 'loading', duration: 2000 })

        const loginCode = await this.getWechatLoginCode()
        if (!loginCode) {
          this.handleLoginError({ message: '获取登录凭证失败', type: 'network' })
          this.loading = false
          this.loadingText = '微信授权登录'
          this.loginStep = ''
          return
        }

        // 步骤3: 调用登录接口
        const loginData = {
          code: loginCode,
          userInfo: userProfile
        }

        await this.wxLogin(loginData)

        // 步骤4: 登录成功
        this.loginStep = 'success'
        this.loadingText = '登录成功'
        this.trackEvent('login_success', {
          timestamp: Date.now()
        })

        // 显示成功动画
        this.showSuccessAnimation()

        // 延迟跳转
        setTimeout(() => {
          this.redirectAfterLogin()
        }, 1500)
      } catch (error) {
        console.error('handleWechatAuth error:', error)
        this.trackEvent('login_error', {
          error: error.message || 'unknown',
          timestamp: Date.now()
        })
        this.handleLoginError(error)
        this.loading = false
        this.loadingText = '微信授权登录'
        this.loginStep = ''
      }
    },

    /**
     * 显示登录成功动画
     */
    showSuccessAnimation() {
      this.showSuccess = true
      this.$u.toast({ title: '登录成功', icon: 'success' })
      
      // 3秒后自动关闭
      setTimeout(() => {
        this.showSuccess = false
      }, 3000)
    },

    /**
     * 关闭成功动画
     */
    closeSuccess() {
      this.showSuccess = false
    },

    /**
     * 处理登录错误
     * @description 区分不同类型的错误,提供针对性的错误提示和重试机制
     * @param {Error|Object} error - 错误对象
     */
    handleLoginError(error) {
      let message = '登录失败,请重试'
      let showRetry = true
      let errorType = 'unknown'

      // 判断错误类型
      if (error.message) {
        const errorMsg = error.message.toLowerCase()
        if (errorMsg.includes('网络') || errorMsg.includes('network') || error.type === 'network') {
          message = '网络连接失败，请检查网络后重试'
          errorType = 'network'
        } else if (errorMsg.includes('授权') || errorMsg.includes('auth') || error.type === 'auth') {
          message = '需要授权才能使用完整功能，点击重试'
          errorType = 'auth'
        } else if (errorMsg.includes('服务器') || errorMsg.includes('server') || error.type === 'server') {
          message = '服务暂时不可用，请稍后再试'
          showRetry = false
          errorType = 'server'
        }
      }

      // 数据埋点：登录错误
      this.trackEvent('login_error_detail', {
        errorType,
        message
      })

      // 显示错误对话框
      uni.showModal({
        title: '登录失败',
        content: message,
        showCancel: showRetry,
        cancelText: '取消',
        confirmText: showRetry ? '重试' : '确定',
        confirmColor: '#07c160',
        success: (res) => {
          if (res.confirm && showRetry) {
            // 重试登录
            this.trackEvent('login_retry', {
              timestamp: Date.now()
            })
            this.handleWechatAuth()
          } else if (res.confirm && !showRetry) {
            // 服务器错误,提供游客模式选项
            this.showGuestOption()
          }
        }
      })
    },

    /**
     * 显示游客模式选项
     * @description 当登录失败时,提供游客模式选项
     */
    showGuestOption() {
      uni.showModal({
        title: '提示',
        content: '登录失败，是否以游客身份继续浏览？',
        confirmText: '继续浏览',
        cancelText: '稍后再说',
        confirmColor: '#ffd300',
        success: (res) => {
          if (res.confirm) {
            this.trackEvent('guest_mode_enter', {
              reason: 'login_failed',
              timestamp: Date.now()
            })
            this.goAsGuest()
          }
        }
      })
    },

    /**
     * 获取用户信息
     * @description 调用uni.getUserProfile获取用户信息(H5环境使用模拟数据)
     * @returns {Promise<Object|null>}
     */
    getUserProfile() {
      return new Promise((resolve) => {
        // #ifdef H5
        // H5环境下使用模拟用户信息
        setTimeout(() => {
          const mockUserInfo = {
            nickName: 'H5测试用户',
            avatarUrl: 'https://picsum.photos/200/200?random=999',
            gender: 1,
            city: '深圳',
            province: '广东',
            country: '中国'
          }
          resolve(mockUserInfo)
        }, 500)
        // #endif

        // #ifdef MP-WEIXIN
        uni.getUserProfile({
          desc: '用于完善用户资料',
          success: (res) => {
            if (res.errMsg === 'getUserProfile:ok' && res.userInfo) {
              resolve(res.userInfo)
            } else {
              this.$u.toast('获取用户信息失败')
              resolve(null)
            }
          },
          fail: (err) => {
            console.error('getUserProfile fail:', err)
            if (err.errMsg.includes('auth deny')) {
              this.handleLoginError({ message: '您拒绝了授权', type: 'auth' })
            } else {
              this.handleLoginError({ message: '获取用户信息失败', type: 'network' })
            }
            resolve(null)
          }
        })
        // #endif
      })
    },

    /**
     * 获取微信登录code
     * @description 调用uni.login获取微信登录凭证(H5环境使用模拟code)
     * @returns {Promise<String|null>}
     */
    getWechatLoginCode() {
      return new Promise((resolve) => {
        // #ifdef H5
        // H5环境下使用模拟code
        setTimeout(() => {
          const mockCode = 'H5_MOCK_CODE_' + Date.now()
          resolve(mockCode)
        }, 300)
        // #endif

        // #ifdef MP-WEIXIN
        uni.login({
          provider: 'weixin',
          success: (res) => {
            if (res.code) {
              resolve(res.code)
            } else {
              console.error('uni.login fail: no code')
              resolve(null)
            }
          },
          fail: (err) => {
            console.error('uni.login fail:', err)
            resolve(null)
          }
        })
        // #endif
      })
    },

    /**
     * 登录成功后跳转
     * @description 跳转到来源页或首页,优化跳转体验
     */
    redirectAfterLogin() {
      this.trackEvent('login_redirect', {
        fromPage: this.fromPage || 'home',
        timestamp: Date.now()
      })

      if (this.fromPage) {
        // 跳转到来源页
        uni.redirectTo({
          url: this.fromPage,
          fail: () => {
            // 如果来源页不存在,跳转到首页
            uni.switchTab({ url: '/pages/index/index' })
          }
        })
      } else {
        // 默认跳转到首页
        uni.switchTab({ url: '/pages/index/index' })
      }
    },

    /**
     * Logo加载失败处理
     * @description Logo图片加载失败时显示占位图
     */
    handleLogoError() {
      console.warn('Logo image load failed')
      this.logoError = true
    },

    /**
     * 跳转到协议页面
     * @description 跳转到用户协议或隐私政策页面
     * @param {String} type - 协议类型(user/privacy)
     */
    goAgreement(type) {
      this.trackEvent('agreement_click', {
        type,
        timestamp: Date.now()
      })

      const urlMap = {
        user: '/pages/agreement/user',
        privacy: '/pages/agreement/privacy'
      }

      const url = urlMap[type]
      if (url) {
        uni.navigateTo({ url })
      }
    },

    /**
     * 以游客身份进入
     * @description 允许用户以游客身份浏览,降低流失率
     */
    goAsGuest() {
      this.trackEvent('guest_mode_enter', {
        timestamp: Date.now()
      })
      this.$u.toast({ title: '欢迎浏览', icon: 'success' })
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.auth-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 60rpx;
  padding-bottom: 40rpx;

  // Logo区域
  .logo-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 100rpx;
    margin-bottom: 40rpx;

    .logo {
      width: 200rpx;
      height: 200rpx;
      border-radius: 40rpx;
      margin-bottom: 30rpx;
      background-color: #ffd300;
      transition: transform 0.3s ease;

      &:active {
        transform: scale(0.95);
      }

      &.logo-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #ffd300 0%, #ffed4e 100%);

        .logo-text {
          font-size: 48rpx;
          font-weight: bold;
          color: #303133;
        }
      }
    }

    .brand-name {
      font-size: 48rpx;
      font-weight: bold;
      color: #303133;
      margin-bottom: 16rpx;
    }

    .brand-slogan {
      font-size: 28rpx;
      color: #606266;
      text-align: center;
      line-height: 40rpx;
      margin-bottom: 20rpx;
    }

    // 社交证明
    .social-proof {
      display: flex;
      gap: 30rpx;
      margin-top: 20rpx;

      .proof-item {
        display: flex;
        align-items: center;
        gap: 8rpx;
        padding: 12rpx 20rpx;
        background-color: rgba(255, 211, 0, 0.1);
        border-radius: 20rpx;

        .proof-text {
          font-size: 24rpx;
          color: #606266;
        }
      }
    }
  }

  // 登录权益说明（可折叠）
  .benefits-section {
    width: 100%;
    background-color: #fff;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);

    .benefits-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;

      .benefits-title {
        font-size: 28rpx;
        font-weight: bold;
        color: #303133;
        display: flex;
        align-items: center;
        gap: 12rpx;

        .benefits-badge {
          font-size: 20rpx;
          color: #fff;
          background: linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%);
          padding: 4rpx 12rpx;
          border-radius: 12rpx;
        }
      }
    }

    .benefits-content {
      margin-top: 30rpx;

      .benefits-list {
        display: flex;
        flex-direction: column;
        gap: 16rpx;

        .benefit-item {
          display: flex;
          align-items: center;
          padding: 20rpx;
          background-color: #fafafa;
          border-radius: 12rpx;
          transition: all 0.3s ease;

          &.highlight {
            background: linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(255, 82, 82, 0.05) 100%);
            border: 1rpx solid rgba(255, 107, 107, 0.3);
          }

          &:active {
            background-color: #f0f0f0;
            transform: scale(0.98);
          }

          .benefit-content {
            flex: 1;
            margin-left: 16rpx;
            display: flex;
            flex-direction: column;
            gap: 4rpx;

            .benefit-text {
              font-size: 28rpx;
              color: #303133;
              font-weight: 500;
            }

            .benefit-desc {
              font-size: 24rpx;
              color: #909399;
            }
          }
        }
      }

      .benefits-tip {
        display: flex;
        align-items: center;
        gap: 8rpx;
        margin-top: 20rpx;
        padding: 16rpx;
        background-color: rgba(255, 107, 107, 0.1);
        border-radius: 12rpx;

        .tip-text {
          font-size: 24rpx;
          color: #ff6b6b;
          font-weight: 500;
        }
      }
    }
  }

  // 授权说明（可折叠）
  .auth-description {
    width: 100%;
    background-color: #fff;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);

    .auth-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;

      .desc-title {
        font-size: 30rpx;
        font-weight: 500;
        color: #303133;
        line-height: 44rpx;
      }
    }

    .auth-content {
      margin-top: 20rpx;

      .desc-subtitle {
        font-size: 26rpx;
        color: #606266;
        text-align: center;
        margin-bottom: 30rpx;
      }

      .permission-list {
        margin: 30rpx 0;
        padding: 0 20rpx;

        .permission-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 24rpx;

          &:last-child {
            margin-bottom: 0;
          }

          .permission-content {
            flex: 1;
            margin-left: 12rpx;
            display: flex;
            flex-direction: column;
            gap: 4rpx;

            .permission-text {
              font-size: 28rpx;
              color: #303133;
              font-weight: 500;
            }

            .permission-desc {
              font-size: 24rpx;
              color: #909399;
            }
          }
        }
      }

      .privacy-note {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 30rpx;
        padding-top: 30rpx;
        border-top: 1rpx solid #e4e7ed;

        .privacy-text {
          font-size: 24rpx;
          color: #909399;
          margin-left: 8rpx;
        }
      }
    }
  }

  // 登录进度可视化
  .login-progress {
    width: 100%;
    margin-bottom: 30rpx;

    .progress-bar {
      width: 100%;
      height: 8rpx;
      background-color: #e4e7ed;
      border-radius: 4rpx;
      overflow: hidden;
      margin-bottom: 20rpx;

      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #07c160 0%, #06ad56 100%);
        border-radius: 4rpx;
        transition: width 0.3s ease;
      }
    }

    .progress-steps {
      display: flex;
      justify-content: space-between;
      padding: 0 20rpx;

      .step-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8rpx;
        flex: 1;

        .step-dot {
          width: 16rpx;
          height: 16rpx;
          border-radius: 50%;
          background-color: #e4e7ed;
          transition: all 0.3s ease;
        }

        .step-text {
          font-size: 22rpx;
          color: #909399;
          transition: color 0.3s ease;
        }

        &.active {
          .step-dot {
            background-color: #07c160;
            transform: scale(1.2);
          }

          .step-text {
            color: #07c160;
            font-weight: 500;
          }
        }

        &.completed {
          .step-dot {
            background-color: #07c160;
          }

          .step-text {
            color: #07c160;
          }
        }
      }
    }
  }

  // 协议确认复选框
  .agreement-checkbox {
    width: 100%;
    margin-bottom: 20rpx;
    padding: 0 10rpx;

    .checkbox-text {
      font-size: 24rpx;
      color: #606266;
      line-height: 36rpx;

      .link {
        color: #ffd300;
        text-decoration: underline;
      }
    }
  }

  // 授权按钮
  .auth-button-wrapper {
    width: 100%;
    margin-bottom: 20rpx;

    .auth-button {
      transition: all 0.3s ease;

      &:active {
        transform: scale(0.98);
        box-shadow: 0 4rpx 12rpx rgba(7, 193, 96, 0.2) !important;
      }
    }

    .button-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12rpx;

      .button-text {
        font-size: 32rpx;
        color: #fff;
        font-weight: bold;
      }
    }
  }

  // 登录成功动画
  .success-animation {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease;

    .success-content {
      background-color: #fff;
      border-radius: 20rpx;
      padding: 60rpx 40rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20rpx;
      animation: scaleIn 0.3s ease;

      .success-icon {
        animation: checkmark 0.6s ease;
      }

      .success-text {
        font-size: 36rpx;
        font-weight: bold;
        color: #303133;
      }

      .success-desc {
        font-size: 26rpx;
        color: #909399;
      }
    }
  }

  // 游客模式（按钮样式）
  .guest-section {
    width: 100%;
    margin-bottom: 30rpx;

    .guest-button {
      transition: all 0.3s ease;

      &:active {
        transform: scale(0.98);
        opacity: 0.8;
      }

      .guest-button-content {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12rpx;

        .guest-button-text {
          font-size: 28rpx;
          color: #909399;
        }
      }
    }
  }

  // 用户协议
  .agreement-section {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    padding: 0 30rpx;
    gap: 4rpx;

    .agreement-text {
      font-size: 24rpx;
      color: #909399;
      line-height: 36rpx;
    }

    .agreement-link {
      font-size: 24rpx;
      color: #ffd300;
      line-height: 36rpx;
      font-weight: 500;
      text-decoration: underline;
      transition: all 0.3s ease;

      &:active {
        color: #e6be00;
        transform: scale(0.98);
      }
    }
  }
}

// 动画
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes scaleIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes checkmark {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}
</style>
