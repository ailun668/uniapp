/**
 * @module OrderAPI
 * @description 订单相关API接口
 * @author AI Developer
 * @date 2025-12-17
 */

const http = uni.$u.http

/**
 * 获取购物车列表
 * @returns {Promise} 返回购物车商品列表
 */
export const getCart = () => {
  return http.get('/api/cart', {
    custom: {
      auth: true
    }
  })
}

/**
 * 添加商品到购物车
 * @param {Object} data - 商品信息
 * @param {Number} data.productId - 商品ID
 * @param {String} data.sku - SKU规格
 * @param {Number} data.quantity - 数量
 * @returns {Promise} 返回添加结果
 */
export const addToCart = (data) => {
  return http.post('/api/cart/add', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 更新购物车商品数量
 * @param {Object} data - 更新信息
 * @param {Number} data.cartId - 购物车项ID
 * @param {Number} data.quantity - 新数量
 * @returns {Promise} 返回更新结果
 */
export const updateCartQuantity = (data) => {
  return http.put('/api/cart/update', data, {
    custom: {
      auth: true,
      toast: false
    }
  })
}

/**
 * 删除购物车商品
 * @param {Array} cartIds - 购物车项ID数组
 * @returns {Promise} 返回删除结果
 */
export const removeFromCart = (cartIds) => {
  return http.delete('/api/cart/remove', {
    data: { cartIds },
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 创建订单
 * @param {Object} data - 订单信息
 * @param {Number} data.addressId - 地址ID
 * @param {Array} data.products - 商品列表
 * @param {Number} data.couponId - 优惠券ID(可选)
 * @param {Number} data.usePoints - 使用积分(可选)
 * @param {String} data.remark - 备注(可选)
 * @returns {Promise} 返回订单创建结果
 */
export const createOrder = (data) => {
  return http.post('/api/order/create', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取订单列表
 * @param {Object} params - 查询参数
 * @param {String} params.status - 订单状态筛选
 * @param {Number} params.page - 页码
 * @param {Number} params.pageSize - 每页数量
 * @returns {Promise} 返回订单列表
 */
export const getOrderList = (params) => {
  return http.get('/api/order/list', {
    params,
    custom: {
      auth: true
    }
  })
}

/**
 * 获取订单详情
 * @param {String} orderId - 订单ID
 * @returns {Promise} 返回订单详细信息
 */
export const getOrderDetail = (orderId) => {
  return http.get(`/api/order/${orderId}`, {
    custom: {
      auth: true
    }
  })
}

/**
 * 取消订单
 * @param {String} orderId - 订单ID
 * @param {String} reason - 取消原因(可选)
 * @returns {Promise} 返回取消结果
 */
export const cancelOrder = (orderId, reason = '') => {
  return http.post('/api/order/cancel', { orderId, reason }, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 确认收货
 * @param {String} orderId - 订单ID
 * @returns {Promise} 返回确认结果
 */
export const confirmReceive = (orderId) => {
  return http.post('/api/order/confirm', { orderId }, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 删除订单
 * @param {String} orderId - 订单ID
 * @returns {Promise} 返回删除结果
 */
export const deleteOrder = (orderId) => {
  return http.delete(`/api/order/delete/${orderId}`, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 订单支付
 * @param {Object} data - 支付信息
 * @param {String} data.orderId - 订单ID
 * @param {String} data.payMethod - 支付方式
 * @returns {Promise} 返回支付参数
 */
export const payOrder = (data) => {
  return http.post('/api/order/pay', data, {
    custom: {
      auth: true,
      toast: false
    }
  })
}

/**
 * 获取物流信息
 * @param {String} orderId - 订单ID
 * @returns {Promise} 返回物流追踪信息
 */
export const getLogistics = (orderId) => {
  return http.get(`/api/order/logistics/${orderId}`, {
    custom: {
      auth: true
    }
  })
}
