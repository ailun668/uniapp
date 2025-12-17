/**
 * @module UserStore
 * @description 用户状态管理模块
 * @author AI Developer
 * @date 2025-12-17
 */

import { getToken, setToken, removeToken, getUserInfo as getLocalUserInfo, setUserInfo as setLocalUserInfo, removeUserInfo } from '@/utils/storage.js'

const state = {
  // 是否已登录
  isLogin: false,
  // Token
  token: getToken(),
  // 用户信息
  userInfo: getLocalUserInfo()
}

const getters = {
  /**
   * 获取用户昵称
   */
  nickname: state => state.userInfo?.nickname || '游客',

  /**
   * 获取用户头像
   */
  avatar: state => state.userInfo?.avatar || '',

  /**
   * 获取VIP等级
   */
  vipLevel: state => state.userInfo?.vipLevel || 'VIP0',

  /**
   * 获取积分
   */
  points: state => state.userInfo?.points || 0,

  /**
   * 是否已登录
   */
  isLoggedIn: state => !!state.token && !!state.userInfo?.id
}

const mutations = {
  /**
   * 设置登录状态
   * @param {Boolean} status - 登录状态
   */
  SET_LOGIN_STATUS(state, status) {
    state.isLogin = status
  },

  /**
   * 设置Token
   * @param {String} token - Token值
   */
  SET_TOKEN(state, token) {
    state.token = token
    setToken(token)
  },

  /**
   * 设置用户信息
   * @param {Object} userInfo - 用户信息对象
   */
  SET_USER_INFO(state, userInfo) {
    state.userInfo = userInfo
    setLocalUserInfo(userInfo)
  },

  /**
   * 更新用户信息(部分更新)
   * @param {Object} data - 需要更新的字段
   */
  UPDATE_USER_INFO(state, data) {
    state.userInfo = { ...state.userInfo, ...data }
    setLocalUserInfo(state.userInfo)
  },

  /**
   * 清除用户信息
   */
  CLEAR_USER_INFO(state) {
    state.isLogin = false
    state.token = ''
    state.userInfo = {}
    removeToken()
    removeUserInfo()
  }
}

const actions = {
  /**
   * 微信登录
   * @param {Object} context - Vuex context
   * @param {Object} payload - 登录参数 {code, userInfo, appid}
   */
  async wxLogin({ commit }, payload = {}) {
    try {
      let loginCode = payload.code

      // 1. 如果没有传入code,则获取微信登录code
      if (!loginCode) {
        const loginRes = await new Promise((resolve, reject) => {
          uni.login({
            provider: 'weixin',
            success: resolve,
            fail: reject
          })
        })
        loginCode = loginRes.code
      }

      console.log('微信登录code:', loginCode)

      // 2. 调用后端登录接口(这里使用Mock数据)
      const Mock = require('@/mock/index.js').default
      const res = await Mock.login({
        code: loginCode,
        appid: payload.appid || 'wx5d480e15a75c53c9',
        userInfo: payload.userInfo
      })

      if (res.code === 200) {
        // 3. 保存Token和用户信息
        commit('SET_TOKEN', res.data.token)
        commit('SET_USER_INFO', res.data.userInfo)
        commit('SET_LOGIN_STATUS', true)

        uni.$u.toast('登录成功')
        return Promise.resolve(res.data)
      } else {
        uni.$u.toast(res.message || '登录失败')
        return Promise.reject(res)
      }
    } catch (error) {
      console.error('wxLogin error:', error)
      uni.$u.toast('登录失败')
      return Promise.reject(error)
    }
  },

  /**
   * 获取用户信息授权
   * @param {Object} context - Vuex context
   */
  async getUserProfile({ commit, state }) {
    try {
      const res = await new Promise((resolve, reject) => {
        uni.getUserProfile({
          desc: '用于完善用户资料',
          success: resolve,
          fail: reject
        })
      })

      console.log('用户授权信息:', res.userInfo)

      // 更新用户信息
      commit('UPDATE_USER_INFO', {
        nickname: res.userInfo.nickName,
        avatar: res.userInfo.avatarUrl,
        gender: res.userInfo.gender,
        city: res.userInfo.city,
        province: res.userInfo.province,
        country: res.userInfo.country
      })

      return Promise.resolve(res.userInfo)
    } catch (error) {
      console.error('getUserProfile error:', error)
      uni.$u.toast('授权失败')
      return Promise.reject(error)
    }
  },

  /**
   * 退出登录
   * @param {Object} context - Vuex context
   */
  async logout({ commit }) {
    try {
      // 调用退出登录接口
      // await api.user.logout()

      // 清除本地数据
      commit('CLEAR_USER_INFO')
      // 清除购物车
      commit('cart/CLEAR_CART', null, { root: true })

      uni.$u.toast('已退出登录')
      return Promise.resolve()
    } catch (error) {
      console.error('logout error:', error)
      return Promise.reject(error)
    }
  },

  /**
   * 更新用户信息
   * @param {Object} context - Vuex context
   * @param {Object} data - 更新数据
   */
  async updateUserInfo({ commit }, data) {
    try {
      // 调用更新接口
      // const res = await api.user.updateUserInfo(data)

      // 更新本地状态
      commit('UPDATE_USER_INFO', data)

      uni.$u.toast('更新成功')
      return Promise.resolve()
    } catch (error) {
      console.error('updateUserInfo error:', error)
      uni.$u.toast('更新失败')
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
