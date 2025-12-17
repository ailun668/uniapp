/**
 * @module MockData
 * @description Mock数据管理模块,用于开发阶段模拟API返回数据
 * @author AI Developer
 * @date 2025-12-17
 */

import mockData from '@/docs/mock-data.json'

/**
 * 模拟网络延迟
 * @param {Number} delay - 延迟时间(毫秒)
 * @returns {Promise}
 */
const sleep = (delay = 500) => {
  return new Promise(resolve => setTimeout(resolve, delay))
}

/**
 * Mock API响应包装
 * @param {Any} data - 返回数据
 * @param {Number} code - 状态码
 * @param {String} message - 消息
 * @returns {Object} API响应格式
 */
const mockResponse = (data, code = 200, message = 'success') => {
  return {
    code,
    message,
    data,
    timestamp: Date.now()
  }
}

/**
 * Mock数据管理类
 */
class MockManager {
  constructor() {
    this.data = mockData
  }

  /**
   * 获取首页数据
   * @returns {Promise}
   */
  async getHomepage() {
    await sleep()
    return mockResponse(this.data.homepage)
  }

  /**
   * 获取商品详情
   * @param {Number} id - 商品ID
   * @returns {Promise}
   */
  async getProductDetail(id) {
    await sleep()
    return mockResponse(this.data.productDetail)
  }

  /**
   * 获取购物车数据
   * @returns {Promise}
   */
  async getCart() {
    await sleep()
    // 优先从本地存储获取
    const localCart = uni.getStorageSync('cart')
    if (localCart && localCart.length > 0) {
      return mockResponse({
        cartItems: localCart,
        summary: this.calculateCartSummary(localCart)
      })
    }
    return mockResponse(this.data.cart)
  }

  /**
   * 添加商品到购物车
   * @param {Object} product - 商品信息
   * @returns {Promise}
   */
  async addToCart(product) {
    await sleep(300)
    const cart = uni.getStorageSync('cart') || []

    // 检查是否已存在
    const index = cart.findIndex(item =>
      item.productId === product.productId && item.sku === product.sku
    )

    if (index > -1) {
      // 已存在,增加数量
      cart[index].quantity += product.quantity
    } else {
      // 不存在,添加新商品
      cart.push({
        id: Date.now(),
        ...product,
        selected: true,
        valid: true
      })
    }

    uni.setStorageSync('cart', cart)
    return mockResponse({ success: true })
  }

  /**
   * 更新购物车商品数量
   * @param {Object} data - 更新信息
   * @returns {Promise}
   */
  async updateCartQuantity(data) {
    await sleep(200)
    const cart = uni.getStorageSync('cart') || []
    const item = cart.find(item => item.id === data.cartId)

    if (item) {
      item.quantity = data.quantity
      uni.setStorageSync('cart', cart)
    }

    return mockResponse({ success: true })
  }

  /**
   * 删除购物车商品
   * @param {Array} cartIds - 购物车项ID数组
   * @returns {Promise}
   */
  async removeFromCart(cartIds) {
    await sleep(300)
    let cart = uni.getStorageSync('cart') || []
    cart = cart.filter(item => !cartIds.includes(item.id))
    uni.setStorageSync('cart', cart)
    return mockResponse({ success: true })
  }

  /**
   * 计算购物车汇总信息
   * @param {Array} cartItems - 购物车项列表
   * @returns {Object} 汇总信息
   */
  calculateCartSummary(cartItems) {
    const selectedItems = cartItems.filter(item => item.selected)
    return {
      totalCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      selectedCount: selectedItems.length,
      totalPrice: selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      totalDiscount: selectedItems.reduce((sum, item) =>
        sum + (item.originalPrice - item.price) * item.quantity, 0),
      payPrice: selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }
  }

  /**
   * 获取用户信息
   * @returns {Promise}
   */
  async getUserInfo() {
    await sleep()
    // 优先从本地存储获取
    const localUserInfo = uni.getStorageSync('userInfo')
    if (localUserInfo) {
      return mockResponse(localUserInfo)
    }
    return mockResponse(this.data.userInfo)
  }

  /**
   * 获取地址列表
   * @returns {Promise}
   */
  async getAddressList() {
    await sleep()
    const localAddress = uni.getStorageSync('addressList')
    if (localAddress && localAddress.length > 0) {
      return mockResponse(localAddress)
    }
    return mockResponse(this.data.addressList)
  }

  /**
   * 获取订单列表
   * @param {Object} params - 查询参数
   * @returns {Promise}
   */
  async getOrderList(params = {}) {
    await sleep()
    let orders = this.data.orderList

    // 按状态筛选
    if (params.status && params.status !== 'all') {
      orders = orders.filter(order => order.status === params.status)
    }

    return mockResponse(orders)
  }

  /**
   * 获取订单详情
   * @param {String} orderId - 订单ID
   * @returns {Promise}
   */
  async getOrderDetail(orderId) {
    await sleep()
    // 这里应该根据orderId查找,示例中直接返回mock数据
    return mockResponse({
      id: orderId,
      orderNo: `FZ${orderId}234567`,
      status: 'waitReceive',
      statusText: '待收货',
      createTime: '2025-12-15 09:10:00',
      products: this.data.orderList[2]?.products || [],
      totalAmount: 680,
      actualAmount: 680
    })
  }

  /**
   * 创建订单
   * @param {Object} data - 订单信息
   * @returns {Promise}
   */
  async createOrder(data) {
    await sleep(1000)
    const orderId = Date.now().toString()
    return mockResponse({
      orderId,
      orderNo: `FZ${orderId}`,
      totalAmount: data.totalAmount || 0,
      actualAmount: data.actualAmount || 0,
      payDeadline: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    })
  }

  /**
   * 微信登录
   * @param {Object} params - 登录参数
   * @returns {Promise}
   */
  async login(params) {
    await sleep(1000)
    const response = this.data.apiResponses.loginSuccess

    // 存储token和用户信息
    uni.setStorageSync('token', response.data.token)
    uni.setStorageSync('userInfo', response.data.userInfo)

    return response
  }

  /**
   * 获取优惠券列表
   * @returns {Promise}
   */
  async getCouponList() {
    await sleep()
    return mockResponse(this.data.couponList)
  }

  /**
   * 获取收藏列表
   * @returns {Promise}
   */
  async getFavoriteList() {
    await sleep()
    const localFavorites = uni.getStorageSync('favoriteList')
    if (localFavorites && localFavorites.length > 0) {
      return mockResponse(localFavorites)
    }
    return mockResponse(this.data.favoriteList)
  }

  /**
   * 添加收藏
   * @param {Number} productId - 商品ID
   * @returns {Promise}
   */
  async addFavorite(productId) {
    await sleep(300)
    const favorites = uni.getStorageSync('favoriteList') || []

    // 检查是否已收藏
    const exists = favorites.some(item => item.productId === productId)
    if (!exists) {
      // 这里应该根据productId获取商品详情,示例中使用mock数据
      favorites.push({
        id: Date.now(),
        productId,
        name: '商品名称',
        image: 'https://picsum.photos/300/300',
        price: 999,
        addTime: new Date().toISOString()
      })
      uni.setStorageSync('favoriteList', favorites)
    }

    return mockResponse({ success: true })
  }

  /**
   * 取消收藏
   * @param {Number} productId - 商品ID
   * @returns {Promise}
   */
  async removeFavorite(productId) {
    await sleep(300)
    let favorites = uni.getStorageSync('favoriteList') || []
    favorites = favorites.filter(item => item.productId !== productId)
    uni.setStorageSync('favoriteList', favorites)
    return mockResponse({ success: true })
  }

  /**
   * 搜索商品
   * @param {String} keyword - 搜索关键词
   * @returns {Promise}
   */
  async searchProducts(keyword) {
    await sleep()
    // 模拟搜索,返回推荐商品
    return mockResponse({
      total: this.data.homepage.recommendProducts.length,
      products: this.data.homepage.recommendProducts
    })
  }

  /**
   * 获取热门搜索
   * @returns {Promise}
   */
  async getHotSearch() {
    await sleep(200)
    return mockResponse(this.data.searchData.hotSearch)
  }
}

// 导出单例
export default new MockManager()
