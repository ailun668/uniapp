import App from './App'

// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false

import store from "store/index.js"
Vue.prototype.$store = store;

// import uView from '@/uni_modules/uview-ui'
// Vue.use(uView)

import uView from "uview-ui";
import 'uview-ui/index.scss';
Vue.use(uView)

import auth from "pages/components/auth.vue";
Vue.component('auth', auth);

// 调用setConfig方法，方法内部会进行对象属性深度合并，可以放心嵌套配置
// 需要在Vue.use(uView)之后执行
// uni.$u.setConfig({
// 	// 修改$u.config对象的属性
// 	config: {
// 		// 修改默认单位为rpx，相当于执行 uni.$u.config.unit = 'rpx'
// 		unit: 'rpx'
// 	},
// 	// 修改$u.props对象的属性
// 	props: {
// 		// 修改radio组件的size参数的默认值，相当于执行 uni.$u.props.radio.size = 30
// 		radio: {
// 			size: 30
// 		}
// 		// 其他组件属性配置
// 		// ......
// 	}
// })

// import request from "@/config/request.js"
// Vue.use(request,app)

require('@/config/request.js')(app)

import '@/static/css/commint.css'

// import commnet from "@/static/js/comment.js"
// Vue.use(commnet); // 添加
// Vue.mixin(commnet);

import commentated from "@/static/js/comment.js"

Vue.use(commentated); // 添加
Vue.mixin(commentated);
Vue.prototype.commentated = commentated

App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
