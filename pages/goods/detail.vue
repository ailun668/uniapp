<template>
  <view class="product-detail">
    <!-- 商品轮播图 -->
    <view class="product-swiper">
      <u-swiper
        :list="product.images"
        :autoplay="false"
        :circular="true"
        height="750rpx"
        indicator
        indicator-mode="dot"
      ></u-swiper>
    </view>

    <!-- 商品基本信息 -->
    <view class="product-info">
      <!-- 价格和分享 -->
      <view class="price-row">
        <view class="price-wrapper">
          <text class="current-price">¥{{ product.price }}</text>
          <text class="original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</text>
          <text class="vip-price" v-if="product.vipPrice">会员价¥{{ product.vipPrice }}</text>
        </view>
        <view class="share-btn" @click="handleShare">
          <Icon name="share" :size="40" color="#606266" />
        </view>
      </view>

      <!-- 销量和评价 -->
      <view class="sales-row">
        <text class="sales-text">已售{{ formatSales(product.sales) }}</text>
        <view class="rating-wrapper" v-if="product.rating">
          <u-rate :value="product.rating" :readonly="true" size="24"></u-rate>
          <text class="comment-count">{{ product.commentCount }}条评价</text>
        </view>
      </view>

      <!-- 商品名称 -->
      <view class="product-title">
        <text class="title-text">{{ product.name }}</text>
      </view>

      <!-- 商品副标题 -->
      <view class="product-subtitle" v-if="product.subtitle">
        <text class="subtitle-text">{{ product.subtitle }}</text>
      </view>

      <!-- 标签 -->
      <view class="product-tags" v-if="product.tags && product.tags.length">
        <u-tag
          v-for="(tag, index) in product.tags"
          :key="index"
          :text="tag"
          type="success"
          size="mini"
          plain
        ></u-tag>
      </view>
    </view>

    <!-- 优惠券 -->
    <view class="coupon-section" v-if="product.coupons && product.coupons.length">
      <view class="section-title">
        <text>优惠券</text>
      </view>
      <view class="coupon-list">
        <view
          v-for="coupon in product.coupons"
          :key="coupon.id"
          class="coupon-item"
          @click="handleReceiveCoupon(coupon)"
        >
          <view class="coupon-info">
            <text class="coupon-name">{{ coupon.name }}</text>
            <text class="coupon-desc" v-if="coupon.condition">满{{ coupon.condition }}可用</text>
          </view>
          <view class="coupon-action">
            <text class="action-text" v-if="coupon.status === '可领取'">领取</text>
            <text class="action-text disabled" v-else>{{ coupon.status }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- SKU选择 -->
    <view class="sku-section" @click="showSkuPopup = true">
      <view class="section-title">
        <text>选择</text>
      </view>
      <view class="sku-preview">
        <text class="sku-text">{{ selectedSkuText || '请选择规格' }}</text>
        <Icon name="arrow-right" :size="28" color="#909399" />
      </view>
    </view>

    <!-- 商品参数 -->
    <view class="params-section" v-if="product.params && product.params.length">
      <view class="section-title">
        <text>商品参数</text>
      </view>
      <view class="params-list">
        <view v-for="(param, index) in product.params" :key="index" class="param-item">
          <text class="param-name">{{ param.name }}</text>
          <text class="param-value">{{ param.value }}</text>
        </view>
      </view>
    </view>

    <!-- 商品详情图 -->
    <view class="detail-section">
      <view class="section-title">
        <text>商品详情</text>
      </view>
      <view class="detail-images">
        <image
          v-for="(img, index) in product.detailImages"
          :key="index"
          :src="img"
          mode="widthFix"
          class="detail-image"
        ></image>
      </view>
    </view>

    <!-- 商品评价 -->
    <view class="comment-section" v-if="product.comments && product.comments.length">
      <view class="section-title">
        <text>商品评价 ({{ product.commentCount }})</text>
        <text class="more-text" @click="goComments">查看全部 ></text>
      </view>

      <!-- 评价列表 -->
      <view class="comment-list">
        <view
          v-for="comment in product.comments.slice(0, 3)"
          :key="comment.id"
          class="comment-item"
        >
          <view class="comment-header">
            <image :src="comment.avatar" mode="aspectFill" class="user-avatar"></image>
            <view class="user-info">
              <text class="user-name">{{ comment.userName }}</text>
              <u-rate :value="comment.rating" :readonly="true" size="20"></u-rate>
            </view>
            <text class="comment-time">{{ formatTime(comment.createTime) }}</text>
          </view>
          <view class="comment-content">
            <text>{{ comment.content }}</text>
          </view>
          <view class="comment-images" v-if="comment.images && comment.images.length">
            <image
              v-for="(img, idx) in comment.images"
              :key="idx"
              :src="img"
              mode="aspectFill"
              class="comment-image"
              @click="previewImage(comment.images, idx)"
            ></image>
          </view>
          <view class="comment-sku">
            <text class="sku-text">{{ comment.sku }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 推荐商品 -->
    <view class="recommend-section" v-if="recommendProducts.length">
      <view class="section-title">
        <text>为你推荐</text>
      </view>
      <view class="recommend-list">
        <view
          v-for="item in recommendProducts"
          :key="item.id"
          class="recommend-item"
          @click="goDetail(item.id)"
        >
          <image :src="item.image" mode="aspectFill" class="recommend-image"></image>
          <text class="recommend-name">{{ item.name }}</text>
          <text class="recommend-price">¥{{ item.price }}</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bar-left">
        <view class="bar-item" @click="goHome">
          <Icon name="home-fill" :size="50" color="#303133" />
          <text>首页</text>
        </view>
        <view class="bar-item" @click="handleFavorite">
          <Icon :name="isFavorite ? 'heart-fill' : 'heart'" :size="50" :color="isFavorite ? '#fa3534' : '#303133'" />
          <text :style="{ color: isFavorite ? '#fa3534' : '' }">收藏</text>
        </view>
        <view class="bar-item" @click="goCart">
          <Icon name="shopping-cart-fill" :size="50" color="#303133" />
          <text>购物车</text>
          <u-badge :value="cartCount" :offset="[-10, -5]" v-if="cartCount > 0"></u-badge>
        </view>
      </view>
      <view class="bar-right">
        <u-button type="warning" @click="handleAddToCart">加入购物车</u-button>
        <u-button type="error" @click="handleBuyNow">立即购买</u-button>
      </view>
    </view>

    <!-- SKU选择弹窗 -->
    <u-popup v-model="showSkuPopup" mode="bottom" :border-radius="24">
      <view class="sku-popup">
        <view class="sku-header">
          <image :src="selectedSkuImage || product.images[0]" mode="aspectFill" class="sku-image"></image>
          <view class="sku-info">
            <text class="sku-price">¥{{ currentPrice }}</text>
            <text class="sku-stock">库存{{ currentStock }}件</text>
            <text class="sku-selected">已选择: {{ selectedSkuText || '请选择' }}</text>
          </view>
          <Icon name="close" :size="40" @click="showSkuPopup = false" class="close-icon" />
        </view>

        <!-- SKU选项 -->
        <view class="sku-content">
          <view v-for="(sku, index) in product.skus" :key="index" class="sku-group">
            <text class="sku-group-title">{{ sku.name }}</text>
            <view class="sku-options">
              <view
                v-for="option in sku.values"
                :key="option.id"
                class="sku-option"
                :class="{ active: selectedSkuIds.includes(option.id) }"
                @click="selectSku(option.id, index)"
              >
                <image
                  v-if="option.image"
                  :src="option.image"
                  mode="aspectFill"
                  class="option-image"
                ></image>
                <text>{{ option.name }}</text>
              </view>
            </view>
          </view>

          <!-- 数量选择 -->
          <view class="quantity-group">
            <text class="sku-group-title">数量</text>
            <u-number-box v-model="quantity" :min="1" :max="currentStock"></u-number-box>
          </view>
        </view>

        <view class="sku-footer">
          <u-button type="error" @click="confirmSku" :disabled="!isSkuComplete">确定</u-button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import Mock from '@/mock/index.js'
import { formatSales, formatTime } from '@/utils/format.js'
import { mapGetters, mapActions } from 'vuex'
import Icon from '@/components/Icon/index.vue'

/**
 * @page ProductDetail
 * @description 商品详情页,展示商品完整信息、SKU选择、评价等
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'ProductDetail',

  components: {
    Icon
  },

  data() {
    return {
      // 商品ID
      productId: 0,
      // 商品信息
      product: {
        images: [],
        coupons: [],
        skus: [],
        params: [],
        detailImages: [],
        comments: []
      },
      // 推荐商品
      recommendProducts: [],
      // 是否显示SKU弹窗
      showSkuPopup: false,
      // 已选择的SKU ID数组
      selectedSkuIds: [],
      // 购买数量
      quantity: 1,
      // 是否收藏
      isFavorite: false,
      // 加载状态
      loading: false
    }
  },

  computed: {
    ...mapGetters('cart', ['cartCount']),

    /**
     * 已选择的SKU文本
     * @returns {String}
     */
    selectedSkuText() {
      if (this.selectedSkuIds.length === 0) return ''

      let text = ''
      this.product.skus?.forEach(sku => {
        const selected = sku.values.find(v => this.selectedSkuIds.includes(v.id))
        if (selected) {
          text += selected.name + ' '
        }
      })
      return text.trim()
    },

    /**
     * 当前选中SKU的价格
     * @returns {Number}
     */
    currentPrice() {
      if (!this.isSkuComplete) return this.product.price || 0

      const combination = this.product.skuCombinations?.find(c =>
        c.skuIds.every(id => this.selectedSkuIds.includes(id))
      )
      return combination?.price || this.product.price || 0
    },

    /**
     * 当前选中SKU的库存
     * @returns {Number}
     */
    currentStock() {
      if (!this.isSkuComplete) return this.product.stock || 0

      const combination = this.product.skuCombinations?.find(c =>
        c.skuIds.every(id => this.selectedSkuIds.includes(id))
      )
      return combination?.stock || this.product.stock || 0
    },

    /**
     * 当前选中SKU的图片
     * @returns {String}
     */
    selectedSkuImage() {
      if (!this.isSkuComplete) return ''

      const combination = this.product.skuCombinations?.find(c =>
        c.skuIds.every(id => this.selectedSkuIds.includes(id))
      )
      return combination?.image || ''
    },

    /**
     * SKU是否选择完整
     * @returns {Boolean}
     */
    isSkuComplete() {
      return this.selectedSkuIds.length === (this.product.skus?.length || 0)
    }
  },

  /**
   * 页面加载
   */
  onLoad(options) {
    if (options.id) {
      this.productId = parseInt(options.id)
      this.loadProductDetail()
    }
  },

  /**
   * 分享配置
   */
  onShareAppMessage() {
    return {
      title: this.product.name,
      path: `/pages/goods/detail?id=${this.productId}`
    }
  },

  methods: {
    ...mapActions('cart', ['addToCart']),
    ...mapActions('user', ['wxLogin']),

    formatSales,
    formatTime,

    /**
     * 加载商品详情
     * @description 从Mock数据加载商品详细信息
     */
    async loadProductDetail() {
      try {
        this.loading = true
        uni.showLoading({ title: '加载中' })

        const res = await Mock.getProductDetail(this.productId)

        if (res.code === 200) {
          this.product = res.data
          this.recommendProducts = res.data.recommendProducts || []

          // 检查是否已收藏
          this.checkFavorite()
        }
      } catch (error) {
        console.error('loadProductDetail error:', error)
        this.$u.toast('加载失败')
      } finally {
        this.loading = false
        uni.hideLoading()
      }
    },

    /**
     * 检查是否已收藏
     */
    async checkFavorite() {
      // 这里应该调用API检查
      // const res = await API.user.checkFavorite(this.productId)
      this.isFavorite = false
    },

    /**
     * 选择SKU
     * @param {Number} optionId - 选项ID
     * @param {Number} groupIndex - 组索引
     */
    selectSku(optionId, groupIndex) {
      const sku = this.product.skus[groupIndex]

      // 移除当前组的旧选择
      sku.values.forEach(v => {
        const index = this.selectedSkuIds.indexOf(v.id)
        if (index > -1) {
          this.selectedSkuIds.splice(index, 1)
        }
      })

      // 添加新选择
      this.selectedSkuIds.push(optionId)
    },

    /**
     * 确认SKU选择
     */
    confirmSku() {
      if (!this.isSkuComplete) {
        this.$u.toast('请选择完整规格')
        return
      }

      this.showSkuPopup = false
    },

    /**
     * 领取优惠券
     * @param {Object} coupon - 优惠券信息
     */
    async handleReceiveCoupon(coupon) {
      if (coupon.status !== '可领取') return

      try {
        // 调用领取接口
        // await API.user.receiveCoupon(coupon.id)
        this.$u.toast('领取成功')
        coupon.status = '已领取'
      } catch (error) {
        console.error('handleReceiveCoupon error:', error)
      }
    },

    /**
     * 分享商品
     */
    handleShare() {
      // #ifdef MP-WEIXIN
      uni.showShareMenu({
        withShareTicket: true
      })
      // #endif
      this.$u.toast('点击右上角分享')
    },

    /**
     * 收藏/取消收藏
     */
    async handleFavorite() {
      try {
        if (this.isFavorite) {
          // await API.user.removeFavorite(this.productId)
          this.isFavorite = false
          this.$u.toast('已取消收藏')
        } else {
          // await API.user.addFavorite(this.productId)
          this.isFavorite = true
          this.$u.toast('收藏成功')
        }
      } catch (error) {
        console.error('handleFavorite error:', error)
      }
    },

    /**
     * 加入购物车
     */
    async handleAddToCart() {
      if (!this.isSkuComplete) {
        this.showSkuPopup = true
        return
      }

      try {
        await this.addToCart({
          productId: this.productId,
          name: this.product.name,
          image: this.selectedSkuImage || this.product.images[0],
          sku: this.selectedSkuText,
          price: this.currentPrice,
          originalPrice: this.product.originalPrice,
          quantity: this.quantity,
          shopId: 1,
          shopName: '官方旗舰店'
        })

        this.showSkuPopup = false
        this.selectedSkuIds = []
        this.quantity = 1
      } catch (error) {
        console.error('handleAddToCart error:', error)
      }
    },

    /**
     * 立即购买
     */
    handleBuyNow() {
      if (!this.isSkuComplete) {
        this.showSkuPopup = true
        return
      }

      // 跳转到订单确认页
      uni.navigateTo({
        url: `/pages/order/confirm?productId=${this.productId}&sku=${encodeURIComponent(this.selectedSkuText)}&quantity=${this.quantity}`
      })
    },

    /**
     * 预览图片
     * @param {Array} images - 图片数组
     * @param {Number} current - 当前索引
     */
    previewImage(images, current) {
      uni.previewImage({
        urls: images,
        current: current
      })
    },

    /**
     * 跳转到评价列表
     */
    goComments() {
      uni.navigateTo({
        url: `/pages/goods/comments?id=${this.productId}`
      })
    },

    /**
     * 跳转到首页
     */
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    },

    /**
     * 跳转到购物车
     */
    goCart() {
      uni.switchTab({ url: '/pages/cart/index' })
    },

    /**
     * 跳转到商品详情
     * @param {Number} id - 商品ID
     */
    goDetail(id) {
      uni.redirectTo({ url: `/pages/goods/detail?id=${id}` })
    }
  }
}
</script>

<style lang="scss" scoped>
.product-detail {
  background-color: #f5f5f5;
  padding-bottom: 120rpx;

  .product-swiper {
    background-color: #fff;
  }

  .product-info {
    background-color: #fff;
    padding: 30rpx;
    margin-bottom: 20rpx;

    .price-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20rpx;

      .price-wrapper {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 16rpx;

        .current-price {
          color: #fa3534;
          font-size: 48rpx;
          font-weight: bold;
        }

        .original-price {
          color: #909399;
          font-size: 28rpx;
          text-decoration: line-through;
        }

        .vip-price {
          color: #ff9900;
          font-size: 24rpx;
          background-color: #fff4e6;
          padding: 4rpx 12rpx;
          border-radius: 8rpx;
        }
      }

      .share-btn {
        padding: 10rpx;
      }
    }

    .sales-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24rpx;

      .sales-text {
        font-size: 24rpx;
        color: #909399;
      }

      .rating-wrapper {
        display: flex;
        align-items: center;
        gap: 12rpx;

        .comment-count {
          font-size: 24rpx;
          color: #909399;
        }
      }
    }

    .product-title {
      margin-bottom: 16rpx;

      .title-text {
        font-size: 32rpx;
        font-weight: bold;
        color: #303133;
        line-height: 48rpx;
      }
    }

    .product-subtitle {
      margin-bottom: 16rpx;

      .subtitle-text {
        font-size: 28rpx;
        color: #606266;
        line-height: 40rpx;
      }
    }

    .product-tags {
      display: flex;
      gap: 12rpx;
      flex-wrap: wrap;
    }
  }

  .coupon-section,
  .sku-section,
  .params-section,
  .detail-section,
  .comment-section,
  .recommend-section {
    background-color: #fff;
    padding: 30rpx;
    margin-bottom: 20rpx;

    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24rpx;
      font-size: 32rpx;
      font-weight: bold;
      color: #303133;

      .more-text {
        font-size: 24rpx;
        font-weight: normal;
        color: #909399;
      }
    }
  }

  .coupon-list {
    .coupon-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24rpx;
      background: linear-gradient(90deg, #fff4e6 0%, #fff 100%);
      border-radius: 12rpx;
      margin-bottom: 16rpx;

      .coupon-info {
        .coupon-name {
          display: block;
          font-size: 28rpx;
          color: #303133;
          font-weight: bold;
          margin-bottom: 8rpx;
        }

        .coupon-desc {
          font-size: 24rpx;
          color: #909399;
        }
      }

      .coupon-action {
        .action-text {
          font-size: 24rpx;
          color: #fa3534;
          padding: 8rpx 24rpx;
          border: 1rpx solid #fa3534;
          border-radius: 32rpx;

          &.disabled {
            color: #c0c4cc;
            border-color: #c0c4cc;
          }
        }
      }
    }
  }

  .sku-section {
    .sku-preview {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .sku-text {
        font-size: 28rpx;
        color: #606266;
      }
    }
  }

  .params-list {
    .param-item {
      display: flex;
      justify-content: space-between;
      padding: 16rpx 0;
      border-bottom: 1rpx solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .param-name {
        font-size: 28rpx;
        color: #909399;
      }

      .param-value {
        font-size: 28rpx;
        color: #303133;
      }
    }
  }

  .detail-images {
    .detail-image {
      width: 100%;
      display: block;
    }
  }

  .comment-list {
    .comment-item {
      padding-bottom: 30rpx;
      margin-bottom: 30rpx;
      border-bottom: 1rpx solid #ebeef5;

      &:last-child {
        border-bottom: none;
        margin-bottom: 0;
      }

      .comment-header {
        display: flex;
        align-items: center;
        margin-bottom: 16rpx;

        .user-avatar {
          width: 64rpx;
          height: 64rpx;
          border-radius: 50%;
          margin-right: 16rpx;
        }

        .user-info {
          flex: 1;

          .user-name {
            display: block;
            font-size: 28rpx;
            color: #303133;
            margin-bottom: 8rpx;
          }
        }

        .comment-time {
          font-size: 24rpx;
          color: #909399;
        }
      }

      .comment-content {
        margin-bottom: 16rpx;
        font-size: 28rpx;
        color: #606266;
        line-height: 40rpx;
      }

      .comment-images {
        display: flex;
        gap: 16rpx;
        margin-bottom: 16rpx;

        .comment-image {
          width: 160rpx;
          height: 160rpx;
          border-radius: 8rpx;
        }
      }

      .comment-sku {
        .sku-text {
          font-size: 24rpx;
          color: #909399;
          background-color: #f5f5f5;
          padding: 8rpx 16rpx;
          border-radius: 8rpx;
        }
      }
    }
  }

  .recommend-list {
    display: flex;
    gap: 20rpx;
    overflow-x: auto;

    .recommend-item {
      flex-shrink: 0;
      width: 200rpx;

      .recommend-image {
        width: 200rpx;
        height: 200rpx;
        border-radius: 12rpx;
        margin-bottom: 12rpx;
      }

      .recommend-name {
        display: block;
        font-size: 24rpx;
        color: #303133;
        margin-bottom: 8rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .recommend-price {
        display: block;
        font-size: 28rpx;
        color: #fa3534;
        font-weight: bold;
      }
    }
  }

  .bottom-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16rpx 30rpx;
    background-color: #fff;
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.1);
    z-index: 100;

    .bar-left {
      display: flex;
      gap: 48rpx;

      .bar-item {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8rpx;
        font-size: 22rpx;
        color: #606266;
      }
    }

    .bar-right {
      display: flex;
      gap: 16rpx;
    }
  }

  .sku-popup {
    max-height: 80vh;
    overflow: hidden;

    .sku-header {
      position: relative;
      display: flex;
      padding: 30rpx;
      border-bottom: 1rpx solid #ebeef5;

      .sku-image {
        width: 160rpx;
        height: 160rpx;
        border-radius: 12rpx;
        margin-right: 24rpx;
      }

      .sku-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;

        .sku-price {
          color: #fa3534;
          font-size: 48rpx;
          font-weight: bold;
          margin-bottom: 12rpx;
        }

        .sku-stock {
          font-size: 24rpx;
          color: #909399;
          margin-bottom: 8rpx;
        }

        .sku-selected {
          font-size: 24rpx;
          color: #606266;
        }
      }

      .close-icon {
        position: absolute;
        top: 30rpx;
        right: 30rpx;
      }
    }

    .sku-content {
      max-height: 50vh;
      overflow-y: auto;
      padding: 30rpx;

      .sku-group {
        margin-bottom: 40rpx;

        .sku-group-title {
          display: block;
          font-size: 28rpx;
          font-weight: bold;
          color: #303133;
          margin-bottom: 20rpx;
        }

        .sku-options {
          display: flex;
          flex-wrap: wrap;
          gap: 16rpx;

          .sku-option {
            padding: 12rpx 32rpx;
            background-color: #f5f5f5;
            border-radius: 8rpx;
            border: 2rpx solid transparent;
            font-size: 28rpx;
            color: #303133;

            &.active {
              background-color: #fff4e6;
              border-color: #ffd300;
              color: #fa3534;
            }

            .option-image {
              width: 64rpx;
              height: 64rpx;
              border-radius: 8rpx;
              margin-bottom: 8rpx;
            }
          }
        }
      }

      .quantity-group {
        .sku-group-title {
          display: block;
          font-size: 28rpx;
          font-weight: bold;
          color: #303133;
          margin-bottom: 20rpx;
        }
      }
    }

    .sku-footer {
      padding: 20rpx 30rpx;
      border-top: 1rpx solid #ebeef5;
    }
  }
}
</style>
