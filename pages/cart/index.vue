<template>
  <view class="cart-page">
    <!-- 空购物车状态 -->
    <EmptyState
      v-if="!cartList.length"
      title="购物车还是空的"
      description="快去挑选心仪的商品吧"
      :showButton="true"
      buttonText="去逛逛"
      @click="goShopping"
    />

    <!-- 有商品时显示 -->
    <template v-else>
      <!-- 购物车列表 -->
      <view class="cart-list">
        <view
          v-for="item in cartList"
          :key="item.id"
          class="cart-item"
          :class="{ invalid: !item.valid }"
        >
          <!-- 左侧选择框 -->
          <view class="item-checkbox">
            <u-checkbox
              v-model="item.checked"
              :disabled="!item.valid"
              @change="toggleSelect(item.id)"
              shape="circle"
              activeColor="#ffd300"
              size="36"
            ></u-checkbox>
          </view>

          <!-- 商品信息 -->
          <view class="item-content" @click="goDetail(item.productId)">
            <!-- 商品图片 -->
            <image
              :src="item.image"
              mode="aspectFill"
              class="item-image"
            ></image>

            <!-- 商品详情 -->
            <view class="item-info">
              <!-- 商品名称 -->
              <text class="item-name">{{ item.name }}</text>

              <!-- SKU规格 -->
              <text class="item-sku" v-if="item.sku">{{ item.sku }}</text>

              <!-- 失效提示 -->
              <view class="invalid-tag" v-if="!item.valid">
                <u-tag text="已失效" type="error" size="mini" plain></u-tag>
              </view>

              <!-- 底部价格和数量 -->
              <view class="item-footer">
                <!-- 价格 -->
                <view class="price-wrapper">
                  <text class="current-price">{{ formatPrice(item.price) }}</text>
                  <text
                    v-if="item.originalPrice && item.originalPrice > item.price"
                    class="original-price"
                  >{{ formatPrice(item.originalPrice) }}</text>
                </view>

                <!-- 数量控制器 -->
                <view class="quantity-wrapper" v-if="item.valid">
                  <u-number-box
                    v-model="item.quantity"
                    :min="1"
                    :max="item.stock"
                    @change="(value) => updateQuantity(item.id, value)"
                    buttonSize="30"
                    inputWidth="60"
                    inputHeight="30"
                  ></u-number-box>
                </view>
              </view>
            </view>
          </view>

          <!-- 右侧删除按钮 -->
          <view class="item-delete" @click="deleteItem(item.id)">
            <u-icon name="trash" size="40" color="#909399"></u-icon>
          </view>
        </view>
      </view>

      <!-- 底部结算栏 -->
      <view class="cart-footer">
        <view class="footer-content">
          <!-- 全选 -->
          <view class="select-all">
            <u-checkbox
              v-model="isAllSelected"
              @change="toggleSelectAll"
              shape="circle"
              activeColor="#ffd300"
              size="36"
            >
              <text class="select-all-text">全选</text>
            </u-checkbox>
          </view>

          <!-- 价格信息 -->
          <view class="price-info">
            <view class="total-price-wrapper">
              <text class="label">合计:</text>
              <text class="total-price">{{ formatPrice(selectedTotalPrice) }}</text>
            </view>
            <view class="discount-info" v-if="selectedDiscount > 0">
              <text class="discount-text">已优惠 {{ formatPrice(selectedDiscount) }}</text>
            </view>
          </view>

          <!-- 结算按钮 -->
          <view class="settlement-wrapper">
            <u-button
              :disabled="selectedCount === 0"
              :text="settlementText"
              @click="goSettlement"
              type="warning"
              :custom-style="settlementButtonStyle"
              size="normal"
            ></u-button>
          </view>
        </view>
      </view>
    </template>
  </view>
</template>

<script>
import { mapState, mapGetters, mapMutations } from 'vuex'
import { formatPrice } from '@/utils/format.js'
import EmptyState from '@/components/EmptyState/index.vue'

/**
 * @page CartPage
 * @description 购物车页面,展示购物车商品列表、选择、数量调整、删除、结算等功能
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'CartPage',

  components: {
    EmptyState
  },

  data() {
    return {
      /**
       * 购物车商品列表(本地数据,用于v-model)
       */
      cartList: []
    }
  },

  computed: {
    ...mapState('cart', {
      storeCartList: 'list'
    }),

    ...mapGetters('cart', [
      'cartCount',
      'selectedList',
      'selectedTotalPrice',
      'selectedDiscount',
      'selectedCount',
      'isAllSelected'
    ]),

    /**
     * 结算按钮文字
     * @returns {String}
     */
    settlementText() {
      return this.selectedCount > 0
        ? `结算(${this.selectedCount})`
        : '结算'
    },

    /**
     * 结算按钮样式
     * @returns {Object}
     */
    settlementButtonStyle() {
      return {
        backgroundColor: this.selectedCount > 0 ? '#ffd300' : '#c0c4cc',
        color: '#303133',
        borderColor: 'transparent'
      }
    }
  },

  /**
   * 页面显示时触发
   */
  onShow() {
    this.loadCartData()
  },

  methods: {
    ...mapMutations('cart', [
      'TOGGLE_SELECT',
      'SELECT_ALL',
      'UPDATE_QUANTITY',
      'REMOVE_FROM_CART'
    ]),

    /**
     * 格式化价格
     * @param {Number} price - 价格
     * @returns {String}
     */
    formatPrice(price) {
      return formatPrice(price)
    },

    /**
     * 加载购物车数据
     * @description 从Vuex加载购物车数据,并初始化选中状态
     */
    async loadCartData() {
      try {
        // 从Vuex store加载购物车
        await this.$store.dispatch('cart/loadCart')

        // 同步到本地数据,添加checked属性用于UI绑定
        this.cartList = this.storeCartList.map(item => ({
          ...item,
          checked: this.$store.state.cart.selectedIds.includes(item.id)
        }))
      } catch (error) {
        console.error('loadCartData error:', error)
        this.$u.toast('加载失败')
      }
    },

    /**
     * 切换商品选中状态
     * @param {Number} id - 商品ID
     */
    toggleSelect(id) {
      this.TOGGLE_SELECT(id)
      // 同步到本地数据
      const item = this.cartList.find(item => item.id === id)
      if (item) {
        item.checked = this.$store.state.cart.selectedIds.includes(id)
      }
    },

    /**
     * 切换全选状态
     * @param {Boolean} checked - 是否全选
     */
    toggleSelectAll(checked) {
      this.SELECT_ALL(checked)
      // 同步到本地数据
      this.cartList.forEach(item => {
        item.checked = checked
      })
    },

    /**
     * 更新商品数量
     * @param {Number} id - 商品ID
     * @param {Number} quantity - 新数量
     */
    updateQuantity(id, quantity) {
      // 查找商品检查库存
      const item = this.cartList.find(item => item.id === id)
      if (!item) return

      // 检查库存
      if (quantity > item.stock) {
        this.$u.toast(`库存不足,最多${item.stock}件`)
        // 恢复到最大库存
        item.quantity = item.stock
        return
      }

      // 更新到Vuex
      this.UPDATE_QUANTITY({ id, quantity })
    },

    /**
     * 删除购物车商品
     * @param {Number} id - 商品ID
     */
    deleteItem(id) {
      uni.showModal({
        title: '提示',
        content: '确定要删除该商品吗?',
        success: (res) => {
          if (res.confirm) {
            // 从Vuex删除
            this.$store.dispatch('cart/removeFromCart', id).then(() => {
              // 从本地数据删除
              const index = this.cartList.findIndex(item => item.id === id)
              if (index > -1) {
                this.cartList.splice(index, 1)
              }
            })
          }
        }
      })
    },

    /**
     * 跳转到商品详情
     * @param {Number} productId - 商品ID
     */
    goDetail(productId) {
      uni.navigateTo({ url: `/pages/goods/detail?id=${productId}` })
    },

    /**
     * 去购物(跳转到首页)
     */
    goShopping() {
      uni.switchTab({ url: '/pages/index/index' })
    },

    /**
     * 去结算
     * @description 检查选中商品,跳转到订单确认页
     */
    goSettlement() {
      if (this.selectedCount === 0) {
        this.$u.toast('请选择要结算的商品')
        return
      }

      // 检查是否有失效商品
      const invalidItems = this.selectedList.filter(item => !item.valid)
      if (invalidItems.length > 0) {
        this.$u.toast('选中的商品中有失效商品,请先删除')
        return
      }

      // 跳转到订单确认页(传递选中的商品ID)
      const selectedIds = this.selectedList.map(item => item.id).join(',')
      uni.navigateTo({
        url: `/pages/order/confirm?from=cart&ids=${selectedIds}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.cart-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;

  .cart-list {
    padding: 20rpx 0;

    .cart-item {
      display: flex;
      align-items: center;
      background-color: #fff;
      margin-bottom: 20rpx;
      padding: 20rpx;
      position: relative;

      &.invalid {
        opacity: 0.6;

        .item-name {
          color: #909399;
        }
      }

      .item-checkbox {
        margin-right: 20rpx;
      }

      .item-content {
        flex: 1;
        display: flex;
        overflow: hidden;

        .item-image {
          width: 160rpx;
          height: 160rpx;
          border-radius: 12rpx;
          margin-right: 20rpx;
          flex-shrink: 0;
        }

        .item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;

          .item-name {
            font-size: 28rpx;
            color: #303133;
            line-height: 40rpx;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            text-overflow: ellipsis;
            margin-bottom: 8rpx;
          }

          .item-sku {
            font-size: 24rpx;
            color: #909399;
            margin-bottom: 8rpx;
          }

          .invalid-tag {
            margin-bottom: 8rpx;
          }

          .item-footer {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;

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

            .quantity-wrapper {
              // uni-app的u-number-box组件样式
            }
          }
        }
      }

      .item-delete {
        margin-left: 20rpx;
        padding: 10rpx;
      }
    }
  }

  .cart-footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: #fff;
    border-top: 1rpx solid #e4e7ed;
    z-index: 100;

    .footer-content {
      display: flex;
      align-items: center;
      padding: 20rpx;
      height: 100rpx;

      .select-all {
        margin-right: 20rpx;

        .select-all-text {
          font-size: 28rpx;
          color: #303133;
          margin-left: 8rpx;
        }
      }

      .price-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-end;

        .total-price-wrapper {
          display: flex;
          align-items: baseline;
          margin-bottom: 4rpx;

          .label {
            font-size: 24rpx;
            color: #606266;
            margin-right: 8rpx;
          }

          .total-price {
            font-size: 36rpx;
            font-weight: bold;
            color: #fa3534;
          }
        }

        .discount-info {
          .discount-text {
            font-size: 20rpx;
            color: #909399;
          }
        }
      }

      .settlement-wrapper {
        margin-left: 20rpx;
      }
    }
  }
}
</style>
