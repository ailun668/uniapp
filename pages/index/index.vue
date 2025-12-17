<template>
  <view class="home-page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <u-search
        v-model="searchKeyword"
        placeholder="搜索商品"
        :show-action="false"
        :clearabled="true"
        shape="round"
        @search="handleSearch"
        @click="goSearch"
        @custom="handleSearch"
      ></u-search>
    </view>

    <!-- 轮播图 -->
    <view class="banner-section" v-if="bannerList.length">
      <u-swiper
        :list="bannerList"
        keyName="image"
        :autoplay="true"
        :circular="true"
        height="400rpx"
        @click="handleBannerClick"
        radius="12"
      ></u-swiper>
    </view>

    <!-- 分类导航 -->
    <view class="category-section" v-if="categories.length">
      <u-grid :col="4" :border="false">
        <u-grid-item
          v-for="item in categories"
          :key="item.id"
          @click="goCategory(item.id)"
        >
          <view class="category-item">
            <image
              :src="item.icon"
              mode="aspectFit"
              class="category-icon"
            ></image>
            <text class="category-name">{{ item.name }}</text>
          </view>
        </u-grid-item>
      </u-grid>
    </view>

    <!-- 秒杀专区 -->
    <view class="flash-sale-section" v-if="flashSale.products && flashSale.products.length">
      <view class="section-header">
        <view class="title">
          <text class="icon">⚡</text>
          <text class="title-text">{{ flashSale.title || '限时秒杀' }}</text>
        </view>
        <view class="countdown" v-if="flashSaleEndTime > 0">
          <u-count-down
            :timestamp="flashSaleEndTime"
            format="HH:mm:ss"
            @finish="onCountdownFinish"
          ></u-count-down>
        </view>
      </view>

      <scroll-view scroll-x class="flash-sale-list">
        <view
          v-for="item in flashSale.products"
          :key="item.id"
          class="flash-sale-item"
          @click="goDetail(item.id)"
        >
          <image :src="item.image" mode="aspectFill" class="flash-image"></image>
          <view class="flash-info">
            <view class="flash-price">
              <text class="sale-price">¥{{ item.salePrice }}</text>
              <text class="original-price">¥{{ item.originalPrice }}</text>
            </view>
            <view class="flash-progress">
              <u-line-progress
                :percentage="calculateProgress(item.sold, item.stock)"
                active-color="#ff6b6b"
                :show-percent="false"
                height="12"
              ></u-line-progress>
              <text class="progress-text">已抢{{ calculateProgress(item.sold, item.stock) }}%</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 推荐商品 -->
    <view class="recommend-section">
      <view class="section-header">
        <text class="title-text">为你推荐</text>
      </view>

      <!-- 商品列表 -->
      <view class="product-list" v-if="products.length">
        <ProductCard
          v-for="item in products"
          :key="item.id"
          :product="item"
          @click="goDetail"
          class="product-item"
        />
      </view>

      <!-- 空状态 -->
      <EmptyState
        v-else-if="!loading"
        title="暂无商品"
        description="敬请期待更多优质商品"
      />

      <!-- 加载更多 -->
      <u-loadmore
        :status="loadmoreStatus"
        @loadmore="loadMore"
        margin-top="20"
        margin-bottom="20"
      />
    </view>
  </view>
</template>

<script>
import Mock from '@/mock/index.js'
import { formatSales } from '@/utils/format.js'
import ProductCard from '@/components/ProductCard/index.vue'
import EmptyState from '@/components/EmptyState/index.vue'

/**
 * @page HomePage
 * @description 首页,展示轮播图、分类、秒杀、推荐商品等
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'HomePage',

  components: {
    ProductCard,
    EmptyState
  },

  data() {
    return {
      // 搜索关键词
      searchKeyword: '',
      // 轮播图列表
      bannerList: [],
      // 分类列表
      categories: [],
      // 秒杀数据
      flashSale: {
        title: '限时秒杀',
        endTime: '',
        products: []
      },
      // 推荐商品列表
      products: [],
      // 页码
      page: 1,
      // 每页数量
      pageSize: 10,
      // 加载状态
      loading: false,
      // 加载更多状态
      loadmoreStatus: 'loadmore',
      // 秒杀结束时间戳
      flashSaleEndTime: 0
    }
  },

  /**
   * 页面加载
   */
  onLoad() {
    this.initData()
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.page = 1
    this.initData().then(() => {
      uni.stopPullDownRefresh()
    })
  },

  /**
   * 上拉加载更多
   */
  onReachBottom() {
    this.loadMore()
  },

  methods: {
    /**
     * 初始化页面数据
     * @description 加载首页所有数据,包括轮播图、分类、秒杀、推荐商品
     */
    async initData() {
      try {
        this.loading = true
        uni.showLoading({ title: '加载中' })

        const res = await Mock.getHomepage()

        if (res.code === 200) {
          const { banners, categories, flashSale, recommendProducts } = res.data

          this.bannerList = banners || []
          this.categories = categories || []
          this.flashSale = flashSale || { products: [] }
          this.products = recommendProducts || []

          // 计算秒杀结束时间戳
          if (flashSale && flashSale.endTime) {
            const endTime = new Date(flashSale.endTime).getTime()
            const now = Date.now()
            this.flashSaleEndTime = Math.max(0, endTime - now)
          }

          // 重置加载状态
          this.loadmoreStatus = 'loadmore'
        }
      } catch (error) {
        console.error('initData error:', error)
        this.$u.toast('加载失败,请重试')
      } finally {
        this.loading = false
        uni.hideLoading()
      }
    },

    /**
     * 加载更多商品
     * @description 分页加载推荐商品
     */
    async loadMore() {
      if (this.loadmoreStatus === 'loading' || this.loadmoreStatus === 'nomore') {
        return
      }

      this.loadmoreStatus = 'loading'
      this.page++

      // 模拟加载延迟
      setTimeout(() => {
        // 这里应该调用API加载更多数据
        // const res = await API.goods.getProductList({ page: this.page })

        // 示例:假设加载到第3页就没有更多了
        if (this.page >= 3) {
          this.loadmoreStatus = 'nomore'
        } else {
          // 可以在这里添加更多商品到products数组
          this.loadmoreStatus = 'loadmore'
        }
      }, 1000)
    },

    /**
     * 计算秒杀进度百分比
     * @param {Number} sold - 已售数量
     * @param {Number} stock - 库存数量
     * @returns {Number} 进度百分比
     */
    calculateProgress(sold, stock) {
      if (!stock) return 0
      return Math.floor((sold / stock) * 100)
    },

    /**
     * 秒杀倒计时结束
     * @description 倒计时结束后重新加载数据
     */
    onCountdownFinish() {
      console.log('秒杀活动已结束')
      this.$u.toast('活动已结束')
      // 重新加载数据
      this.initData()
    },

    /**
     * 点击轮播图
     * @param {Number} index - 轮播图索引
     */
    handleBannerClick(index) {
      const banner = this.bannerList[index]
      if (banner && banner.link) {
        uni.navigateTo({ url: banner.link })
      }
    },

    /**
     * 处理搜索
     * @param {String} keyword - 搜索关键词
     */
    handleSearch(keyword) {
      const searchKey = keyword || this.searchKeyword
      if (!searchKey || !searchKey.trim()) {
        this.$u.toast('请输入搜索关键词')
        return
      }
      // 跳转到搜索页，并传递关键词
      uni.navigateTo({
        url: `/pages/search/index?keyword=${encodeURIComponent(searchKey.trim())}`
      })
    },

    /**
     * 跳转到搜索页（点击搜索框时）
     */
    goSearch() {
      // 如果已有关键词，直接搜索；否则跳转到搜索页
      if (this.searchKeyword && this.searchKeyword.trim()) {
        this.handleSearch()
      } else {
        uni.navigateTo({ url: '/pages/search/index' })
      }
    },

    /**
     * 跳转到分类页
     * @param {Number} id - 分类ID
     */
    goCategory(id) {
      uni.navigateTo({ url: `/pages/category/index?id=${id}` })
    },

    /**
     * 跳转到商品详情
     * @param {Number} id - 商品ID
     */
    goDetail(id) {
      uni.navigateTo({ url: `/pages/goods/detail?id=${id}` })
    }
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 20rpx;

  .search-bar {
    padding: 20rpx 30rpx;
    background-color: #ffd300;
  }

  .banner-section {
    padding: 20rpx 30rpx;
  }

  .category-section {
    background-color: #fff;
    margin: 20rpx 0;
    padding: 20rpx 0;

    .category-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .category-icon {
        width: 80rpx;
        height: 80rpx;
        margin-bottom: 10rpx;
      }

      .category-name {
        font-size: 24rpx;
        color: #606266;
      }
    }
  }

  .flash-sale-section {
    background-color: #fff;
    margin: 20rpx 0;
    padding: 20rpx;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;

      .title {
        display: flex;
        align-items: center;

        .icon {
          font-size: 36rpx;
          margin-right: 10rpx;
        }

        .title-text {
          font-size: 32rpx;
          font-weight: bold;
          color: #303133;
        }
      }

      .countdown {
        font-size: 24rpx;
        color: #fa3534;
      }
    }

    .flash-sale-list {
      white-space: nowrap;
      padding: 10rpx 0;

      .flash-sale-item {
        display: inline-block;
        width: 200rpx;
        margin-right: 20rpx;

        .flash-image {
          width: 200rpx;
          height: 200rpx;
          border-radius: 12rpx;
        }

        .flash-info {
          margin-top: 10rpx;

          .flash-price {
            display: flex;
            align-items: baseline;
            margin-bottom: 8rpx;

            .sale-price {
              color: #fa3534;
              font-size: 32rpx;
              font-weight: bold;
            }

            .original-price {
              color: #909399;
              font-size: 24rpx;
              text-decoration: line-through;
              margin-left: 8rpx;
            }
          }

          .flash-progress {
            .progress-text {
              display: block;
              font-size: 20rpx;
              color: #909399;
              margin-top: 4rpx;
              text-align: center;
            }
          }
        }
      }
    }
  }

  .recommend-section {
    background-color: #fff;
    padding: 20rpx;
    min-height: 400rpx;

    .section-header {
      margin-bottom: 20rpx;

      .title-text {
        font-size: 32rpx;
        font-weight: bold;
        color: #303133;
      }
    }

    .product-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;

      .product-item {
        width: 340rpx;
        margin-bottom: 20rpx;
      }
    }
  }
}
</style>
