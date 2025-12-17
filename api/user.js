/**
 * @module UserAPI
 * @description 用户相关API接口
 * @author AI Developer
 * @date 2025-12-17
 */

const http = uni.$u.http

/**
 * 微信登录
 * @param {Object} params - 登录参数
 * @param {String} params.code - 微信登录code
 * @param {String} params.appid - 小程序appid
 * @param {Object} params.userInfo - 用户信息(可选)
 * @returns {Promise} 返回登录结果,包含token和用户信息
 */
export const login = (params) => {
  return http.post('/api/auth/login', params, {
    custom: {
      auth: false,  // 登录接口不需要token
      toast: true
    }
  })
}

/**
 * 退出登录
 * @returns {Promise} 返回退出结果
 */
export const logout = () => {
  return http.post('/api/auth/logout', {}, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取用户信息
 * @returns {Promise} 返回用户详细信息
 */
export const getUserInfo = () => {
  return http.get('/api/user/info', {
    custom: {
      auth: true
    }
  })
}

/**
 * 更新用户信息
 * @param {Object} data - 用户信息
 * @param {String} data.nickname - 昵称(可选)
 * @param {String} data.avatar - 头像URL(可选)
 * @param {Number} data.gender - 性别(可选)
 * @returns {Promise} 返回更新结果
 */
export const updateUserInfo = (data) => {
  return http.put('/api/user/update', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取收货地址列表
 * @returns {Promise} 返回地址列表
 */
export const getAddressList = () => {
  return http.get('/api/address/list', {
    custom: {
      auth: true
    }
  })
}

/**
 * 新增收货地址
 * @param {Object} data - 地址信息
 * @param {String} data.name - 收货人姓名
 * @param {String} data.mobile - 手机号
 * @param {String} data.province - 省份
 * @param {String} data.city - 城市
 * @param {String} data.district - 区县
 * @param {String} data.detail - 详细地址
 * @param {Boolean} data.isDefault - 是否默认地址
 * @returns {Promise} 返回新增结果
 */
export const createAddress = (data) => {
  return http.post('/api/address/create', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 更新收货地址
 * @param {Object} data - 地址信息(包含id)
 * @returns {Promise} 返回更新结果
 */
export const updateAddress = (data) => {
  return http.put('/api/address/update', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 删除收货地址
 * @param {Number} id - 地址ID
 * @returns {Promise} 返回删除结果
 */
export const deleteAddress = (id) => {
  return http.delete(`/api/address/delete/${id}`, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取优惠券列表
 * @param {String} status - 状态筛选: all-全部, available-可用, used-已使用, expired-已过期
 * @returns {Promise} 返回优惠券列表
 */
export const getCouponList = (status = 'all') => {
  return http.get('/api/coupon/list', {
    params: { status },
    custom: {
      auth: true
    }
  })
}

/**
 * 领取优惠券
 * @param {Number} couponId - 优惠券ID
 * @returns {Promise} 返回领取结果
 */
export const receiveCoupon = (couponId) => {
  return http.post('/api/coupon/receive', { couponId }, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取收藏列表
 * @param {Number} page - 页码
 * @param {Number} pageSize - 每页数量
 * @returns {Promise} 返回收藏列表
 */
export const getFavoriteList = (page = 1, pageSize = 20) => {
  return http.get('/api/favorite/list', {
    params: { page, pageSize },
    custom: {
      auth: true
    }
  })
}

/**
 * 添加收藏
 * @param {Number} productId - 商品ID
 * @returns {Promise} 返回添加结果
 */
export const addFavorite = (productId) => {
  return http.post('/api/favorite/add', { productId }, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 取消收藏
 * @param {Number} productId - 商品ID
 * @returns {Promise} 返回取消结果
 */
export const removeFavorite = (productId) => {
  return http.delete(`/api/favorite/remove/${productId}`, {
    custom: {
      auth: true,
      toast: true
    }
  })
}
