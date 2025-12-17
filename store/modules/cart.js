/**
 * @module CartStore
 * @description 购物车状态管理模块
 * @author AI Developer
 * @date 2025-12-17
 */

import { getStorage, setStorage, STORAGE_KEYS } from '@/utils/storage.js'

const state = {
  // 购物车列表
  list: getStorage(STORAGE_KEYS.CART, []),
  // 选中的商品ID列表
  selectedIds: []
}

const getters = {
  /**
   * 购物车商品总数
   */
  cartCount: state => {
    return state.list.reduce((total, item) => total + item.quantity, 0)
  },

  /**
   * 选中商品列表
   */
  selectedList: state => {
    return state.list.filter(item => state.selectedIds.includes(item.id))
  },

  /**
   * 选中商品总价
   */
  selectedTotalPrice: state => {
    return state.list
      .filter(item => state.selectedIds.includes(item.id))
      .reduce((total, item) => total + item.price * item.quantity, 0)
  },

  /**
   * 选中商品原价总额
   */
  selectedOriginalPrice: state => {
    return state.list
      .filter(item => state.selectedIds.includes(item.id))
      .reduce((total, item) => total + (item.originalPrice || item.price) * item.quantity, 0)
  },

  /**
   * 选中商品总优惠
   */
  selectedDiscount: state => {
    return state.list
      .filter(item => state.selectedIds.includes(item.id))
      .reduce((total, item) => total + ((item.originalPrice || item.price) - item.price) * item.quantity, 0)
  },

  /**
   * 选中商品数量
   */
  selectedCount: state => {
    return state.selectedIds.length
  },

  /**
   * 是否全选
   */
  isAllSelected: state => {
    return state.list.length > 0 && state.selectedIds.length === state.list.length
  }
}

const mutations = {
  /**
   * 设置购物车列表
   * @param {Array} list - 购物车列表
   */
  SET_CART_LIST(state, list) {
    state.list = list
    setStorage(STORAGE_KEYS.CART, list)
  },

  /**
   * 添加商品到购物车
   * @param {Object} product - 商品信息
   */
  ADD_TO_CART(state, product) {
    // 检查是否已存在相同商品和规格
    const index = state.list.findIndex(item =>
      item.productId === product.productId && item.sku === product.sku
    )

    if (index > -1) {
      // 已存在,增加数量
      state.list[index].quantity += product.quantity
    } else {
      // 不存在,添加新商品
      state.list.push({
        id: Date.now(), // 生成唯一ID
        ...product,
        selected: true,
        valid: true
      })
    }

    setStorage(STORAGE_KEYS.CART, state.list)
  },

  /**
   * 更新商品数量
   * @param {Object} payload - {id: 商品ID, quantity: 数量}
   */
  UPDATE_QUANTITY(state, { id, quantity }) {
    const item = state.list.find(item => item.id === id)
    if (item) {
      item.quantity = Math.max(1, quantity) // 至少为1
      setStorage(STORAGE_KEYS.CART, state.list)
    }
  },

  /**
   * 删除购物车商品
   * @param {Number|Array} ids - 商品ID或ID数组
   */
  REMOVE_FROM_CART(state, ids) {
    const idsArray = Array.isArray(ids) ? ids : [ids]
    state.list = state.list.filter(item => !idsArray.includes(item.id))
    state.selectedIds = state.selectedIds.filter(id => !idsArray.includes(id))
    setStorage(STORAGE_KEYS.CART, state.list)
  },

  /**
   * 切换商品选中状态
   * @param {Number} id - 商品ID
   */
  TOGGLE_SELECT(state, id) {
    const index = state.selectedIds.indexOf(id)
    if (index > -1) {
      state.selectedIds.splice(index, 1)
    } else {
      state.selectedIds.push(id)
    }
  },

  /**
   * 全选/取消全选
   * @param {Boolean} selected - 是否全选
   */
  SELECT_ALL(state, selected) {
    if (selected) {
      state.selectedIds = state.list.map(item => item.id)
    } else {
      state.selectedIds = []
    }
  },

  /**
   * 清空购物车
   */
  CLEAR_CART(state) {
    state.list = []
    state.selectedIds = []
    setStorage(STORAGE_KEYS.CART, [])
  }
}

const actions = {
  /**
   * 从服务器加载购物车
   * @param {Object} context - Vuex context
   */
  async loadCart({ commit, rootGetters }) {
    try {
      // 如果已登录,从服务器获取
      if (rootGetters['user/isLoggedIn']) {
        const Mock = require('@/mock/index.js').default
        const res = await Mock.getCart()

        if (res.code === 200) {
          commit('SET_CART_LIST', res.data.cartItems || [])
        }
      } else {
        // 未登录,从本地存储加载
        const localCart = getStorage(STORAGE_KEYS.CART, [])
        commit('SET_CART_LIST', localCart)
      }

      return Promise.resolve()
    } catch (error) {
      console.error('loadCart error:', error)
      return Promise.reject(error)
    }
  },

  /**
   * 添加商品到购物车
   * @param {Object} context - Vuex context
   * @param {Object} product - 商品信息
   */
  async addToCart({ commit, rootGetters }, product) {
    try {
      // 如果已登录,调用接口
      if (rootGetters['user/isLoggedIn']) {
        const Mock = require('@/mock/index.js').default
        await Mock.addToCart(product)
      }

      // 更新本地状态
      commit('ADD_TO_CART', product)

      uni.$u.toast('已加入购物车')
      return Promise.resolve()
    } catch (error) {
      console.error('addToCart error:', error)
      uni.$u.toast('添加失败')
      return Promise.reject(error)
    }
  },

  /**
   * 删除购物车商品
   * @param {Object} context - Vuex context
   * @param {Number|Array} ids - 商品ID或ID数组
   */
  async removeFromCart({ commit, rootGetters }, ids) {
    try {
      // 如果已登录,调用接口
      if (rootGetters['user/isLoggedIn']) {
        const Mock = require('@/mock/index.js').default
        const idsArray = Array.isArray(ids) ? ids : [ids]
        await Mock.removeFromCart(idsArray)
      }

      // 更新本地状态
      commit('REMOVE_FROM_CART', ids)

      uni.$u.toast('已删除')
      return Promise.resolve()
    } catch (error) {
      console.error('removeFromCart error:', error)
      uni.$u.toast('删除失败')
      return Promise.reject(error)
    }
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
