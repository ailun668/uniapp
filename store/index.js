import Vue from "vue"
import Vuex from 'vuex'
Vue.use(Vuex)

const state = {
	count: 166,
	todos: [{
			id: 1,
			text: '水果类',
			done: true
		},
		{
			id: 2,
			text: '苹果',
			done: true
		},
		{
			id: 3,
			text: '苹果',
			done: false
		}
	],

}

const getters = {}

const mutations = {}

const actions = {
	actionsetNma() {
		uni.showToast({
			icon: 'none',
			title: '我是一个外部方法'
		})
	},
	login() {
		uni.showToast({
			icon: 'none',
			title: 'VUEX login 方法'
		})
	},
	//微信登录 异步必须放在这里，而不是放在mutations 里面
	wxappid(context) {
		return new Promise((resolve, reject) => {
			uni.login({
				provider: 'weixin',
				success: res1 => {
					console.log('微信code', res1);
					//后台登录的地址
					Vue.prototype.$u.api.login({
						code: res1.code,
						appid: Vue.prototype.appid,
						token: uni.getStorageSync("token")
					}).then(res2 => {
						console.log("返回登录信息", res2);
						uni.setStorageSync("token", res2.data.token)

						if (res2, msg === '登录陈宫') {
							Vue.prototype.$u.toast('登录成功');
							context.commit("setUserInfo", res2.data);
							context.commit("setIslogin", true); //设置状态为登录成功
							context.commit("setNeedAuth", false) //无需授权
						}
						resolve('login执行完毕');
					})
				},
				fail: res3 => {
					Vue.prototype.$u.toast('授权失败');
					reject('登录完毕，获取code 失败')
				}
			})
		})
	},
	authUserInfo(context) {
		return new Promise((resolve, reject) => {
			console.log('正在授权');
			uni.getUserProfile({
				provider: 'weixin',
				lang: 'zh_CN',
				success: res => {
					console.log('用户' + JSON.stringify(res));
					// context.commit("setUserInfo", {
					// 	nickname: res.userInfo.nickName,
					// 	sex: res.userInfo.gender === 1,
					// 	avatar: res.userInfo.avatarUrl,
					// 	city: res.userInfo.city
					// })
					// console.log('userinfo', res.userInfo);
					// uni.showLoading({
					// 	mask: true,
					// 	title: '正在授权'
					// })


					//后台用户授权

					Vue.prototype.$u.api.auth({
						appid: Vue.prototype.appid,
						userinfo: context.state.userinfo //注意使用方法
					}).then(res => {
						console.log('授权登录结构', res);
						// if (res.msg === '授权成功') {
						// 	context.commit("setUserInfo", true);
						// 	this.dispatch("updateUserInfo");
						// 	uni.hideLoading();
						// 	context.commit('setNeedAuth', false) //无需授权
						// } else {
						// 	Vue.prototype.$u.toast('授权失败');
						// }
						resolve('授权执行完毕');
					}).catch(err => {
						uni.hideLoading();
						Vue.prototype.$u.toast('授权出错');
						reject('获取出错');
					})

				}
			})
		})
	}

}


const store = new Vuex.Store({
	state,
	getters,
	mutations,
	actions
})
export default store;
