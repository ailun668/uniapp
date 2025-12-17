<template>
	<view class="home" style="border: 2px solid #005384;">
		<view style="color:red;font-size: 30rpx;">HOME/INDEX.VUE *********************</view>
		<button type="default" @click="wxlogin()" class="margin3">
			微信登录111
		</button>
		<button type="default" @getuserinfo="authUserInfo" open-type="getUserInfo" class="margin3">
			微信登录233
		</button>

		<u-button class="margin3" @click="goto('/pages/my/index')" type="primary" shape="circle">
			微信登录
		</u-button>

		<u-button type="primary" shape="circle" text="VUEX==actionsetNma" @click="actionsetNma" class="margin3"
			style="margin: 10px;">
		</u-button>

		<u-button class="margin3" type="primary" shape="circle" text="VUEX==actionsetNma" @click="login"></u-button>

		<u-button class="margin3" type="primary" shape="circle" text="VIEW 方法" @click="viewfun"></u-button>
		<u-notify ref="uNotify" message="Hi uView"></u-notify>
	</view>
</template>

<script>
	import Vue from 'vue'
	let toast = new Vue({})
	// import { 	mapState } from 'vuex'
	import {
		mapState,
		mapGetters,
		mapActions,
		mapMutations
	} from "vuex";

	export default {
		name: 'home',
		data() {
			return {

			}
		},
		onLoad() {
			this.init();
		},
		mounted() {
			this.init();
		},
		methods: {
			...mapActions(['login', 'actionsetNma', 'wxappid',"authUserInfo"]),
			init() {
				this.login();
			},
			viewfun() {
				this.$refs.uNotify.show({
					top: 10,
					type: 'error',
					color: '#000',
					bgColor: '#e8e8e8',
					message: 'Hi uView',
					duration: 1000 * 3,
					fontSize: 20,
					safeAreaInsetTop: true
				})
			},
			wxlogin() {
				this.actionsetNma();
				this.wxappid();
				console.log('巴巴爸爸不不’');
			},

			goto(url) {
				let that = this;
				uni.showModal({
					mask: true,
					title: '温馨提示',
					content: '微信授权登录后才能正常使用小程序功能',
					success(res) {
						if (res.confirm) {
							uni.getUserProfile({
								des: '获取你的昵称、头像',
								success: userRes => {
									if (userRes.errMsg == 'getUserProfile:ok' && userRes.userInfo !=
										undefined) {
										var userInfo = {
											avatarUrl: userRes.userInfo.avatarUrl,
											nickName: userRes.userInfo.nickName
										}
										//对页面中变量进行赋值
										that.nickName = userRes.userInfo.nickName;
										that.headerUrl = userRes.userInfo.avatarUrl;
										that.getUserOpenId(userInfo)
									} else {
										uni.showToast({
											icon: 'none',
											title: '获取失败,请重试'
										})
									}
								}
							})
						}
					}
				})
				// uni.navigateTo({
				// 	url:url
				// })
			}
		}
	}
</script>

<style scoped>
	.margin3 {
		margin: 20upx;
		margin: 20rpx;
	}

	button {
		width: 300rpx;
		font-size: 30rpx;
		margin: 10rpx;
	}
</style>
