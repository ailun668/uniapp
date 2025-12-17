/**
 * @module StorageUtils
 * @description 本地存储工具函数,封装uni.storage API
 * @author AI Developer
 * @date 2025-12-17
 */

/**
 * 存储键名常量
 */
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_INFO: 'userInfo',
  CART: 'cart',
  ADDRESS_LIST: 'addressList',
  SEARCH_HISTORY: 'searchHistory',
  BROWSE_HISTORY: 'browseHistory',
  FAVORITE_LIST: 'favoriteList'
}

/**
 * 存储数据
 * @param {String} key - 键名
 * @param {Any} value - 值
 * @returns {Boolean} 是否存储成功
 */
export const setStorage = (key, value) => {
  try {
    uni.setStorageSync(key, value)
    return true
  } catch (error) {
    console.error(`setStorage error: ${key}`, error)
    return false
  }
}

/**
 * 获取数据
 * @param {String} key - 键名
 * @param {Any} defaultValue - 默认值
 * @returns {Any} 存储的值或默认值
 */
export const getStorage = (key, defaultValue = null) => {
  try {
    const value = uni.getStorageSync(key)
    return value !== undefined && value !== '' ? value : defaultValue
  } catch (error) {
    console.error(`getStorage error: ${key}`, error)
    return defaultValue
  }
}

/**
 * 删除数据
 * @param {String} key - 键名
 * @returns {Boolean} 是否删除成功
 */
export const removeStorage = (key) => {
  try {
    uni.removeStorageSync(key)
    return true
  } catch (error) {
    console.error(`removeStorage error: ${key}`, error)
    return false
  }
}

/**
 * 清空所有存储
 * @returns {Boolean} 是否清空成功
 */
export const clearStorage = () => {
  try {
    uni.clearStorageSync()
    return true
  } catch (error) {
    console.error('clearStorage error:', error)
    return false
  }
}

/**
 * 获取Token
 * @returns {String} Token值
 */
export const getToken = () => {
  return getStorage(STORAGE_KEYS.TOKEN, '')
}

/**
 * 设置Token
 * @param {String} token - Token值
 * @returns {Boolean} 是否设置成功
 */
export const setToken = (token) => {
  return setStorage(STORAGE_KEYS.TOKEN, token)
}

/**
 * 删除Token
 * @returns {Boolean} 是否删除成功
 */
export const removeToken = () => {
  return removeStorage(STORAGE_KEYS.TOKEN)
}

/**
 * 获取用户信息
 * @returns {Object} 用户信息对象
 */
export const getUserInfo = () => {
  return getStorage(STORAGE_KEYS.USER_INFO, {})
}

/**
 * 设置用户信息
 * @param {Object} userInfo - 用户信息
 * @returns {Boolean} 是否设置成功
 */
export const setUserInfo = (userInfo) => {
  return setStorage(STORAGE_KEYS.USER_INFO, userInfo)
}

/**
 * 删除用户信息
 * @returns {Boolean} 是否删除成功
 */
export const removeUserInfo = () => {
  return removeStorage(STORAGE_KEYS.USER_INFO)
}

/**
 * 添加搜索历史
 * @param {String} keyword - 搜索关键词
 * @param {Number} maxLength - 最大保存数量
 * @returns {Boolean} 是否添加成功
 */
export const addSearchHistory = (keyword, maxLength = 10) => {
  if (!keyword || !keyword.trim()) return false

  try {
    let history = getStorage(STORAGE_KEYS.SEARCH_HISTORY, [])

    // 移除已存在的相同关键词
    history = history.filter(item => item !== keyword)

    // 添加到最前面
    history.unshift(keyword)

    // 限制最大数量
    if (history.length > maxLength) {
      history = history.slice(0, maxLength)
    }

    return setStorage(STORAGE_KEYS.SEARCH_HISTORY, history)
  } catch (error) {
    console.error('addSearchHistory error:', error)
    return false
  }
}

/**
 * 获取搜索历史
 * @returns {Array} 搜索历史数组
 */
export const getSearchHistory = () => {
  return getStorage(STORAGE_KEYS.SEARCH_HISTORY, [])
}

/**
 * 清空搜索历史
 * @returns {Boolean} 是否清空成功
 */
export const clearSearchHistory = () => {
  return setStorage(STORAGE_KEYS.SEARCH_HISTORY, [])
}
