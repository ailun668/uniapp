/**
 * @module Store
 * @description Vuex状态管理主入口 - 重构版
 * @author AI Developer
 * @date 2025-12-17
 */

import Vue from "vue"
import Vuex from 'vuex'

// 导入模块
import user from './modules/user.js'
import cart from './modules/cart.js'

Vue.use(Vuex)

/**
 * 应用全局状态
 */
const state = {
	// 系统信息
	systemInfo: {},
	// 网络类型
	networkType: '',
	// 是否显示TabBar
	showTabBar: true
}

/**
 * 全局Getters
 */
const getters = {
	/**
	 * 获取设备类型
	 */
	deviceType: state => {
		return state.systemInfo.platform || 'unknown'
	}
}

/**
 * 全局Mutations
 */
const mutations = {
	/**
	 * 设置系统信息
	 * @param {Object} systemInfo - 系统信息
	 */
	SET_SYSTEM_INFO(state, systemInfo) {
		state.systemInfo = systemInfo
	},

	/**
	 * 设置网络类型
	 * @param {String} networkType - 网络类型
	 */
	SET_NETWORK_TYPE(state, networkType) {
		state.networkType = networkType
	},

	/**
	 * 设置TabBar显示状态
	 * @param {Boolean} show - 是否显示
	 */
	SET_TABBAR_SHOW(state, show) {
		state.showTabBar = show
	}
}

/**
 * 全局Actions
 */
const actions = {
	/**
	 * 初始化应用
	 * @param {Object} context - Vuex context
	 */
	async initApp({ commit }) {
		try {
			// 获取系统信息
			const systemInfo = uni.getSystemInfoSync()
			commit('SET_SYSTEM_INFO', systemInfo)

			// 获取网络类型
			const networkInfo = await new Promise((resolve) => {
				uni.getNetworkType({
					success: resolve
				})
			})
			commit('SET_NETWORK_TYPE', networkInfo.networkType)

			// 加载购物车
			await this.dispatch('cart/loadCart')

			console.log('应用初始化完成')
		} catch (error) {
			console.error('initApp error:', error)
		}
	}
}

/**
 * 创建Vuex Store实例
 */
const store = new Vuex.Store({
	state,
	getters,
	mutations,
	actions,
	modules: {
		user,
		cart
	}
})

export default store
