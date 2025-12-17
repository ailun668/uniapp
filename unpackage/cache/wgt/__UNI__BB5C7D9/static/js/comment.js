//全局JS文件
import Vue from "vue"
var toast = new Vue({});
//JS公用方法 end********
// // 导入框架组件
// import ZjTabbar from './zj-tabbar/zj-tabbar.vue'
// import ZjNavbar from './zj-navbar/zj-navbar.vue'
// import ZjRecord from './zj-record/zj-record.vue'
// // 存储组件列表
// const components = {
// 	'zj-tabbar': ZjTabbar,
// 	'zj-navbar': ZjNavbar,
// 	'zj-record': ZjRecord
// }
// export default {
// 	install(Vue) {
// 		for (const name in components) {
// 			console.log(name)
// 			Vue.component(name, components[name])
// 		}
// 	}
// }

export default {
	install(Vue, options) {
		// Vue.component('zhejiang', zhejiang);
		//外部需要$this.topJS 就可以
		(Vue.prototype.navigateTo3 = function(url) {
			Vue.prototype.$u.toast('页面跳转页面跳转页面跳转页面跳转');
			uni.navigateTo({
				url: url
			});
		}),
		(Vue.prototype.goto2 = function(url) {
			this.$u.toast('页面跳转22');
			this.$u.route({
				url: url
			});
		}),
		(Vue.prototype.topJS = function() {
			console.log(111111)
			// Vue.prototype.$message('JS全局映入方法测试成功*******111')
			Vue.prototype.$u.toast('我是一个全局提示');
		}),
		//全局方式返回
		(Vue.prototype.Aarugmens = function(x, y, callback) {
			callback(x + y)
		})
	},
	methods: {
		showtoast() {
			Vue.prototype.$u.toast('我是事件提示');
		}
	},
	data() {
		return {
			imggsrc2: require('../images/a.gif'),
			vuecount: '测试一个服务结果',
			elementTrue: ["令狐冲", "令狐冲", "令狐冲", "令狐冲", "令狐冲"]
		}
	},
}

// 暴露一个方法 原型不挂载智能内部使用  WZP 
export const wzp4 = {
	data() {
		return {
			Hunru: '测试一个数据',
			TABage: [1,2,2,3,45],
		}
	},
	//提示成功
	errortt: (msg)=>{
		 return "agasdfasdfasd"
	},

	login: function(user, pwd) {
		$("#loginBtn").attr("disabled", "disabled").css({
			"cursor": "no-drop",
			"background": "#3c6485",
			"color": "#c3bfbf"
		}).html('<i class="el-icon-loading"></i> 进入系统中,请稍后...');

		setTimeout(() => {
			window.location.href = "index.html";
		}, 1000);
	}
}
