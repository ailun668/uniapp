<template>
  <view class="product-card" @click="handleClick">
    <!-- 商品图片 -->
    <view class="product-image-wrapper">
      <image
        :src="product.image"
        mode="aspectFill"
        class="product-image"
        :lazy-load="true"
      ></image>
      <!-- 标签 -->
      <view class="tags" v-if="product.tags && product.tags.length">
        <u-tag
          v-for="(tag, index) in product.tags.slice(0, 2)"
          :key="index"
          :text="tag"
          type="error"
          size="mini"
          plain
        ></u-tag>
      </view>
    </view>

    <!-- 商品信息 -->
    <view class="product-info">
      <!-- 商品名称 -->
      <text class="product-name">{{ product.name }}</text>

      <!-- 价格和销量 -->
      <view class="product-footer">
        <view class="price-wrapper">
          <text class="current-price">{{ formatPrice(product.price) }}</text>
          <text
            v-if="product.originalPrice && product.originalPrice > product.price"
            class="original-price"
          >{{ formatPrice(product.originalPrice) }}</text>
        </view>
        <view class="sales" v-if="product.sales">
          <text class="sales-text">销量{{ formatSales(product.sales) }}</text>
        </view>
      </view>

      <!-- 评分 -->
      <view class="rating" v-if="product.rating">
        <u-rate
          :value="product.rating"
          :readonly="true"
          :size="20"
          active-color="#FF9900"
        ></u-rate>
        <text class="comment-count" v-if="product.commentCount">
          ({{ product.commentCount }})
        </text>
      </view>
    </view>
  </view>
</template>

<script>
import { formatPrice, formatSales } from '@/utils/format.js'

/**
 * @component ProductCard
 * @description 商品卡片组件,用于展示商品基本信息
 * @author AI Developer
 * @date 2025-12-17
 *
 * @property {Object} product - 商品信息对象
 * @property {Number} product.id - 商品ID
 * @property {String} product.name - 商品名称
 * @property {String} product.image - 商品图片URL
 * @property {Number} product.price - 商品价格
 * @property {Number} product.originalPrice - 原价(可选)
 * @property {Number} product.sales - 销量(可选)
 * @property {Array} product.tags - 标签数组(可选)
 * @property {Number} product.rating - 评分(可选)
 * @property {Number} product.commentCount - 评论数(可选)
 *
 * @event {Function} click - 点击商品卡片时触发,传递商品ID
 */
export default {
  name: 'ProductCard',

  props: {
    /**
     * 商品信息对象
     */
    product: {
      type: Object,
      required: true,
      default: () => ({})
    }
  },

  methods: {
    /**
     * 格式化价格
     * @param {Number} price - 价格
     * @returns {String} 格式化后的价格
     */
    formatPrice(price) {
      return formatPrice(price)
    },

    /**
     * 格式化销量
     * @param {Number} sales - 销量
     * @returns {String} 格式化后的销量
     */
    formatSales(sales) {
      return formatSales(sales)
    },

    /**
     * 处理点击事件
     * @description 点击商品卡片时触发,向父组件传递商品ID
     */
    handleClick() {
      this.$emit('click', this.product.id)
    }
  }
}
</script>

<style lang="scss" scoped>
.product-card {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  &:active {
    transform: scale(0.98);
  }

  .product-image-wrapper {
    position: relative;
    width: 100%;
    height: 340rpx;
    overflow: hidden;

    .product-image {
      width: 100%;
      height: 100%;
    }

    .tags {
      position: absolute;
      top: 10rpx;
      left: 10rpx;
      display: flex;
      gap: 8rpx;
      flex-wrap: wrap;
    }
  }

  .product-info {
    padding: 20rpx;

    .product-name {
      font-size: 28rpx;
      color: #303133;
      line-height: 40rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
      min-height: 80rpx;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: 16rpx;

      .price-wrapper {
        display: flex;
        align-items: baseline;
        gap: 8rpx;

        .current-price {
          color: #fa3534;
          font-size: 32rpx;
          font-weight: bold;
        }

        .original-price {
          color: #909399;
          font-size: 24rpx;
          text-decoration: line-through;
        }
      }

      .sales {
        .sales-text {
          font-size: 24rpx;
          color: #909399;
        }
      }
    }

    .rating {
      display: flex;
      align-items: center;
      margin-top: 12rpx;
      gap: 8rpx;

      .comment-count {
        font-size: 24rpx;
        color: #909399;
      }
    }
  }
}
</style>
