<template>
	<view>
		<u-subsection :list="list" :current="curNow" @change="sectionChange"></u-subsection>

		<auth v-if="curNow==0"></auth>
		<Aa v-if="curNow==1"></Aa>
		<Bb v-if="curNow==2"></Bb>


		<view>
			<view class="title">
				全局方法
			</view>
			<u-button type="primary" size="mini" shape="circle" text="提示方法" @click="topJS()"></u-button>
			<u-button type="primary" size="mini" shape="circle" text="页面跳转" @click="navigateTo3('/pages/my/abcd')">
			</u-button>

			<u-button type="primary" size="mini" shape="circle" text="页面跳转方法2" @click="goto2('/pages/my/abcd')">
			</u-button>


			<u-button type="primary" size="mini" shape="circle" text="Methods 方法" @click="showtoast('')"></u-button>
			<image :src="imggsrc2"></image>
			<p>{{vuecount}}</p>
			<ul>
				<li v-for="v,i in elementTrue" :key="i">
					{{v}}
				</li>
			</ul>

			<u-button type="primary" size="mini" shape="circle" text="Methods 方法" @click="suddess()"></u-button>
			<p>==== {{quanju}}=   {{errortt}}==  {{Hunru}}=  {{TABage}}=</p>

		</view>
	</view>

</template>

<script>
	import Aa from "@/pages/components/A.vue"
	import Bb from "@/pages/components/B.vue"
	import {
		wzp4
	} from "@/static/js/comment.js";
	export default {
		components: {
			Aa,
			Bb
		},
		mixins: [wzp4],
		mounted() {
			console.log(wzp4.errortt(), "999999999999999999");
		},
		data() {
			return {
				// 或者如下，也可以配置keyName参数修改对象键名
				list: ['页面跳转', '待评价', '已付款'],
				curNow: 0,
				quanju: wzp4.errortt()
			}
		},
		methods: {
			sectionChange(index) {
				this.curNow = index;
			}
		}
	}
</script>

<style scoped>
	button {
		margin: 20rpx;
	}

	image {
		width: 30rpx;
		height: 30rpx;
	}
</style>
