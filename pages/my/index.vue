<template>
  <view class="my-page">
    <!-- 用户信息卡片 -->
    <view class="user-card" @click="handleUserCardClick">
      <!-- 未登录状态 -->
      <view v-if="!isLoggedIn" class="login-prompt">
        <u-avatar
          :src="defaultAvatar"
          size="120"
        ></u-avatar>
        <view class="login-info">
          <text class="login-text">点击登录</text>
          <text class="login-desc">登录后享受更多权益</text>
        </view>
        <u-icon name="arrow-right" size="40" color="#fff"></u-icon>
      </view>

      <!-- 已登录状态 -->
      <view v-else class="user-info">
        <u-avatar
          :src="userInfo.avatar || defaultAvatar"
          size="120"
          @click.stop="goUserInfo"
        ></u-avatar>
        <view class="info-content">
          <view class="name-row">
            <text class="nickname">{{ userInfo.nickname || '飞猪用户' }}</text>
            <u-tag
              :text="userInfo.vipLevelName || 'VIP1'"
              type="warning"
              size="mini"
              plain
              @click.stop="goVipCenter"
            ></u-tag>
          </view>
          <text class="mobile">{{ userInfo.mobile || '未绑定手机号' }}</text>
        </view>
        <u-icon name="arrow-right" size="40" color="#fff"></u-icon>
      </view>

      <!-- 用户资产 -->
      <view v-if="isLoggedIn" class="user-assets">
        <view class="asset-item" @click.stop="goPoints">
          <text class="asset-label">积分</text>
          <text class="asset-value">{{ userInfo.points || 0 }}</text>
        </view>
        <view class="divider"></view>
        <view class="asset-item" @click.stop="goBalance">
          <text class="asset-label">余额</text>
          <text class="asset-value">¥{{ formatBalance(userInfo.balance) }}</text>
        </view>
      </view>
    </view>

    <!-- 订单管理 -->
    <view class="order-section">
      <view class="section-header">
        <text class="section-title">我的订单</text>
        <view class="view-all" @click="goOrderList('all')">
          <text class="view-all-text">查看全部</text>
          <u-icon name="arrow-right" size="28" color="#909399"></u-icon>
        </view>
      </view>

      <view class="order-types">
        <view
          v-for="item in orderTypes"
          :key="item.type"
          class="order-type-item"
          @click="goOrderList(item.type)"
        >
          <view class="icon-wrapper">
            <u-icon :name="item.icon" size="56" color="#303133"></u-icon>
            <u-badge
              v-if="orderStats[item.type] > 0"
              :count="orderStats[item.type]"
              :offset="[-10, 10]"
            ></u-badge>
          </view>
          <text class="order-type-text">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 我的资产 -->
    <view class="assets-section" v-if="isLoggedIn">
      <view class="asset-grid">
        <view class="asset-grid-item" @click="goCouponList">
          <view class="asset-icon">
            <u-icon name="coupon-fill" size="48" color="#ffd300"></u-icon>
            <u-badge
              v-if="userInfo.coupons > 0"
              :count="userInfo.coupons"
              :offset="[-8, 8]"
            ></u-badge>
          </view>
          <text class="asset-grid-text">优惠券</text>
        </view>
        <view class="asset-grid-item" @click="goPoints">
          <view class="asset-icon">
            <u-icon name="integral-fill" size="48" color="#ff9900"></u-icon>
          </view>
          <text class="asset-grid-text">积分</text>
        </view>
        <view class="asset-grid-item" @click="goBalance">
          <view class="asset-icon">
            <u-icon name="wallet-fill" size="48" color="#07c160"></u-icon>
          </view>
          <text class="asset-grid-text">余额</text>
        </view>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <u-grid :col="3" :border="false">
        <u-grid-item
          v-for="item in menuList"
          :key="item.id"
          @click="goMenu(item)"
        >
          <view class="menu-item">
            <u-icon :name="item.icon" size="48" color="#606266"></u-icon>
            <text class="menu-text">{{ item.name }}</text>
          </view>
        </u-grid-item>
      </u-grid>
    </view>

    <!-- 退出登录 -->
    <view class="logout-section" v-if="isLoggedIn">
      <u-button
        text="退出登录"
        @click="handleLogout"
        type="default"
        size="normal"
        :custom-style="logoutButtonStyle"
      ></u-button>
    </view>
  </view>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

/**
 * @page MyPage
 * @description 个人中心页面,展示用户信息、订单管理、常用功能等
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'MyPage',

  data() {
    return {
      /**
       * 默认头像
       */
      defaultAvatar: 'https://picsum.photos/200/200?random=999',

      /**
       * 订单类型列表
       */
      orderTypes: [
        { type: 'waitPay', name: '待付款', icon: 'clock-fill' },
        { type: 'waitDeliver', name: '待发货', icon: 'order' },
        { type: 'waitReceive', name: '待收货', icon: 'car-fill' },
        { type: 'afterSale', name: '售后', icon: 'server-fill' }
      ],

      /**
       * 功能菜单列表
       */
      menuList: [
        {
          id: 1,
          name: '收货地址',
          icon: 'map-fill',
          url: '/pages/address/list'
        },
        {
          id: 2,
          name: '我的收藏',
          icon: 'heart-fill',
          url: '/pages/favorite/list'
        },
        {
          id: 3,
          name: '浏览足迹',
          icon: 'clock-fill',
          url: '/pages/history/list'
        },
        {
          id: 4,
          name: '联系客服',
          icon: 'chat-fill',
          url: '/pages/service/index'
        },
        {
          id: 5,
          name: '关于我们',
          icon: 'info-circle-fill',
          url: '/pages/about/index'
        },
        {
          id: 6,
          name: '设置',
          icon: 'setting-fill',
          url: '/pages/setting/index'
        }
      ],

      /**
       * 订单统计数据
       */
      orderStats: {
        waitPay: 0,
        waitDeliver: 0,
        waitReceive: 0,
        afterSale: 0
      }
    }
  },

  computed: {
    ...mapState('user', ['userInfo']),
    ...mapGetters('user', ['isLoggedIn', 'nickname', 'avatar']),

    /**
     * 退出登录按钮样式
     * @returns {Object}
     */
    logoutButtonStyle() {
      return {
        backgroundColor: '#fff',
        color: '#fa3534',
        borderColor: '#fa3534',
        borderWidth: '1px',
        borderStyle: 'solid'
      }
    }
  },

  /**
   * 页面显示时加载数据
   */
  onShow() {
    this.loadUserData()
  },

  methods: {
    ...mapActions('user', ['logout']),

    /**
     * 加载用户数据
     * @description 如果已登录,加载用户信息和订单统计
     */
    async loadUserData() {
      if (!this.isLoggedIn) {
        return
      }

      try {
        // 加载用户信息
        await this.$store.dispatch('user/getUserProfile')

        // 加载订单统计(从mock数据中获取)
        const Mock = require('@/mock/index.js').default
        const userInfoRes = await Mock.getUserInfo()

        if (userInfoRes.code === 200 && userInfoRes.data.orderStats) {
          this.orderStats = userInfoRes.data.orderStats
        }
      } catch (error) {
        console.error('loadUserData error:', error)
      }
    },

    /**
     * 格式化余额
     * @param {Number} balance - 余额
     * @returns {String}
     */
    formatBalance(balance) {
      if (typeof balance !== 'number') return '0.00'
      return balance.toFixed(2)
    },

    /**
     * 处理用户卡片点击
     * @description 未登录时跳转登录页,已登录时不做处理
     */
    handleUserCardClick() {
      if (!this.isLoggedIn) {
        this.goLogin()
      }
    },

    /**
     * 跳转到登录页
     */
    goLogin() {
      uni.navigateTo({ url: '/pages/home/index' })
    },

    /**
     * 跳转到个人信息编辑页
     */
    goUserInfo() {
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: '/pages/user/edit' })
    },

    /**
     * 跳转到会员中心
     */
    goVipCenter() {
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: '/pages/vip/index' })
    },

    /**
     * 跳转到积分页面
     */
    goPoints() {
      if (!this.isLoggedIn) {
        this.goLogin()
        return
      }
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: '/pages/points/index' })
    },

    /**
     * 跳转到余额页面
     */
    goBalance() {
      if (!this.isLoggedIn) {
        this.goLogin()
        return
      }
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: '/pages/balance/index' })
    },

    /**
     * 跳转到优惠券列表
     */
    goCouponList() {
      if (!this.isLoggedIn) {
        this.goLogin()
        return
      }
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: '/pages/coupon/list' })
    },

    /**
     * 跳转到订单列表
     * @param {String} type - 订单类型(all/waitPay/waitDeliver/waitReceive/afterSale)
     */
    goOrderList(type) {
      if (!this.isLoggedIn) {
        this.goLogin()
        return
      }
      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: `/pages/order/list?type=${type}` })
    },

    /**
     * 跳转到功能菜单
     * @param {Object} item - 菜单项
     */
    goMenu(item) {
      // 收货地址、收藏、客服等需要登录
      const needLoginMenus = [1, 2, 3]
      if (needLoginMenus.includes(item.id) && !this.isLoggedIn) {
        this.goLogin()
        return
      }

      this.$u.toast('功能开发中')
      // uni.navigateTo({ url: item.url })
    },

    /**
     * 退出登录
     * @description 弹出确认框,确认后执行退出登录操作
     */
    handleLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗?',
        success: async (res) => {
          if (res.confirm) {
            try {
              // 调用Vuex退出登录
              await this.logout()

              this.$u.toast('已退出登录')

              // 刷新页面数据
              this.orderStats = {
                waitPay: 0,
                waitDeliver: 0,
                waitReceive: 0,
                afterSale: 0
              }
            } catch (error) {
              console.error('logout error:', error)
              this.$u.toast('退出失败')
            }
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.my-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20rpx;

  // 用户信息卡片
  .user-card {
    background: linear-gradient(135deg, #ffd300, #ffed4e);
    padding: 40rpx 30rpx;
    margin-bottom: 20rpx;

    .login-prompt,
    .user-info {
      display: flex;
      align-items: center;
      margin-bottom: 30rpx;

      .login-info,
      .info-content {
        flex: 1;
        margin-left: 20rpx;

        .login-text,
        .nickname {
          font-size: 32rpx;
          font-weight: bold;
          color: #fff;
          margin-bottom: 8rpx;
          display: block;
        }

        .login-desc,
        .mobile {
          font-size: 24rpx;
          color: rgba(255, 255, 255, 0.8);
          display: block;
        }

        .name-row {
          display: flex;
          align-items: center;
          gap: 12rpx;
          margin-bottom: 8rpx;
        }
      }
    }

    .user-assets {
      display: flex;
      align-items: center;
      background-color: rgba(255, 255, 255, 0.3);
      border-radius: 12rpx;
      padding: 20rpx;

      .asset-item {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;

        .asset-label {
          font-size: 24rpx;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 8rpx;
        }

        .asset-value {
          font-size: 28rpx;
          font-weight: bold;
          color: #fff;
        }
      }

      .divider {
        width: 1rpx;
        height: 60rpx;
        background-color: rgba(255, 255, 255, 0.3);
      }
    }
  }

  // 订单管理
  .order-section {
    background-color: #fff;
    padding: 30rpx;
    margin-bottom: 20rpx;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30rpx;

      .section-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #303133;
      }

      .view-all {
        display: flex;
        align-items: center;

        .view-all-text {
          font-size: 26rpx;
          color: #909399;
          margin-right: 4rpx;
        }
      }
    }

    .order-types {
      display: flex;
      justify-content: space-around;

      .order-type-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12rpx;

        .icon-wrapper {
          position: relative;
        }

        .order-type-text {
          font-size: 24rpx;
          color: #606266;
        }
      }
    }
  }

  // 我的资产
  .assets-section {
    background-color: #fff;
    padding: 20rpx 30rpx;
    margin-bottom: 20rpx;

    .asset-grid {
      display: flex;
      justify-content: space-around;

      .asset-grid-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12rpx;

        .asset-icon {
          position: relative;
        }

        .asset-grid-text {
          font-size: 26rpx;
          color: #606266;
        }
      }
    }
  }

  // 功能菜单
  .menu-section {
    background-color: #fff;
    padding: 20rpx 0;
    margin-bottom: 20rpx;

    .menu-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12rpx;
      padding: 20rpx 0;

      .menu-text {
        font-size: 26rpx;
        color: #606266;
      }
    }
  }

  // 退出登录
  .logout-section {
    padding: 0 30rpx;
    margin-top: 40rpx;
  }
}
</style>
