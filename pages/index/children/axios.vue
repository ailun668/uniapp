<template>
	<view class="content3" style="border:3px soli blue; width: 100%;">
		<div class="border">
			<view class="title6">接口请求</view>
			<u-button @click="goto('/pages/my/qwr')" type="primary" icon="map" text="子改变父亲组件"></u-button>
			父传子：：：{{ceshi}}
			<image src="../../../static/images/ic_contacts_selected.png" class="serch"></image>
		</div>
		<u-button @click="getpost" type="primary" icon="map" text="接口请求"></u-button>
		<u-button @click="getpost3" type="primary" icon="map" text="接口请求3"></u-button>
		<u-notice-bar :text="title" direction="column"></u-notice-bar>
	</view>
</template>

<script>
	import Vue from "vue"
	import {
		postMenu,
		getMenu
	} from '@/config/api.js';
	export default {
		name: 'content3',
		props: {
			ceshi: {
				type: String,
				required: true
			},
		},
		inject: ['message'],
		data() {
			return {
				title: ['Hello', 'Hello', 'Hello', 'Hello'],
				abc: {
					background: 'black',
					color: '#fff'
				}
			}
		},

		created() {
			// 也可以直接通过uni.$u.post发出请求，注意此处需要写上接口地址
			// 发出post，假设需要带上token
			// get请求



			uni.showToast({
				icon: 'none',
				title: '接口请求333333'
			})
		},
		mounted() {

		},
		methods: {
			getpost() {
				uni.showToast({
					icon: 'none',
					title: '接口请YYYYY'
				});

				uni.request({
					url: 'http://localhost:3000/users', //仅为示例，并非真实接口地址。
					success(res) {
						console.log(res, "==============dddd");
					}
				});


				// uni.request({
				// 	url:'http://localhost:3000/users',
				// 	success:res=>{
				// 		console.log(res,"=============>>>")
				// 	}
				// })


				// Vue.prototype.$u.http.get('/users').then(res => {
				// 	console.log(res, "3333333333333")
				// }).catch(err => {
				// 	console.log(err, "4444444444444")
				// })
			},
			getpost3() {
				uni.$u.http.get('/photos').then(res => {
					console.log(res, "3333333333333")
				}).catch(err => {
					console.log(err, "4444444444444")
				})
			},
			locahurl() {
				this.$u.route({
					url: 'pages/my/qwr'
				});
			},
			goto(e) {
				this.$emit('gaibianni')
				this.$parent.zujianchuanzhi += `${e}===测试文件`;
			}
		}
	}
</script>

<style>
	.serch {
		width: 20upx;
		height: 20upx;
	}

	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.logo2 {
		width: 100rpx;
		height: 100rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
