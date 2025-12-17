<template>
	<view class="content">
		<text>PPPPPPPPPPPPPPPPPPPPPPPPPPPP</text>


		<u-tag text="页面跳转" @click="navigateTo3()"></u-tag>
		<u-tag text="跳转" type="warning" @click="navigateTo2()"></u-tag>
		<u-tag text="标签" type="success"></u-tag>
		<u-tag text="标签" type="error"></u-tag>

		<image class="logo" src="/static/logo.png"></image>

		<view>
			<u-swipe-action>
				<u-swipe-action-item :options="options1">
					<view class="swipe-action u-border-top u-border-bottom">
						<view class="swipe-action__content">
							<text class="swipe-action__content__text">基础使用</text>
						</view>
					</view>
				</u-swipe-action-item>
			</u-swipe-action>
		</view>


		<view class="images4">
			<view v-for="(v,i) in  5" :key="i" @click="locahurl()">
				<image src="../../static/images/a.gif"></image>
				<text>跳转1111 {{v}}</text>
			</view>

		</view>
		<text>视频轮播</text>
		<view style="width: 100%; height:300rpx;">
			<u-swiper :list="list4" keyName="url" :autoplay="false" class="swiperimg" style="height: 100vh;"></u-swiper>
		</view>

		<view style="border: 5px solid yellow; margin: 20px; ">
			<zujiantongxin ceshi='父亲传给儿子的数据====' @gaibianni='gaibianshuju($event)' />
			子改变父亲：：：{{zujianchuanzhi}}====================
		</view>

		<view style="border: 10px solid #001A35; width: 100%;">
			<view class="title6" style="padding:3px; background: #DEDEDE;">接口请求方法DDD.VUE</view>
			<axios ceshi='父传子=======' />
		</view>
		<view style="height: 20rpx;"></view>
	</view>
</template>

<script>
	import zujiantongxin from './children/zujiantongxin.vue'
	import axios from './children/axios.vue'
	export default {
		components: {
			zujiantongxin,
			axios
		},
		provide: {
			message: '测试传入一个数据////'
		},
		data() {
			return {
				options1: [{
					text: '删除'
				}],
				list4: [{
					// url: 'https://cdn.uviewui.com/uview/resources/video.mp4',
					url: 'https://cdn.uviewui.com/uview/swiper/swiper3.png',
					title: '昨夜星辰昨夜风，画楼西畔桂堂东',
					poster: 'https://cdn.uviewui.com/uview/swiper/swiper1.png'
				}, {
					url: 'https://cdn.uviewui.com/uview/swiper/swiper2.png',
					title: '身无彩凤双飞翼，心有灵犀一点通'
				}, {
					url: 'https://cdn.uviewui.com/uview/swiper/swiper3.png',
					title: '谁念西风独自凉，萧萧黄叶闭疏窗，沉思往事立残阳'
				}],
				title: 'Hello',
				zujianchuanzhi: '好喜欢你',
				//SW组件
				background: ['color1', 'color2', 'color3'],
				indicatorDots: true,
				autoplay: true,
				interval: 2000,
				duration: 500,
				istrue: false,
				menutop: undefined
			}
		},
		onLoad() {
			const query = wx.createSelectorQuery();
			query.select("#abde").boundingClientRect()
			query.exec((res) => {
				console.log(res, "=========>>");
			})
		},
		methods: {
			gaibianshuju() {
				this.zujianchuanzhi += "我被盖板了====="
			},
			change() {},
			navigateTo3() {
				// uni.navigateTo({
				// 	url: '/pages/my/about'
				// });
				this.$u.route({
					url: '/pages/my/about'
				});
			},
			navigateTo2() {
				uni.navigateTo({
					url: '/pages/my/abcd'
				});
			},
			//页面跳转
			locahurl() {
				this.$u.route({
					url: 'pages/my/qwr'
				});
			},
			toBaseInfo() {
				this.$u.toast('页面跳转页面跳转页面跳转页面跳转');
				uni.showToast({
					icon: 'none',
					title: '22222222'
				})

			}

		},
		computed: {
			ccc: function() {
				return this.istrue;
			}
		},
		onPageScroll(e) {
			console.log(e);
			e.scrollTop >= 420 ? this.istrue = true : this.istrue = false;
		}
	}
</script>

<style scoped lang="scss">
	.swiperimg {
		height: 400rpx;
	}

	.dispFlex {
		width: 100%;
		display: flex;
		flex-wrap: wrap;

		button {
			flex: 1;
			width: 25%;
			min-width: 25%;
			max-width: 25%;
		}
	}

	.scroll6 .tab {
		width: 30rpx;
		height: 30rpx;
	}

	.action4 {
		font-size: 60rpx;
		color: #fff;
		animation: .25s, 100ms;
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

	.images4 {
		display: flex;
		justify-content: space-around;
		text-align: center;
		margin: 10px 0;
		width: 100%;
	}

	.images4 image {
		width: 80rpx;
		height: 80rpx;
	}

	.images4 text {
		display: block;
		font-size: 12px;
	}


	.u-page {
		padding: 0;
	}

	.u-demo-block__title {
		padding: 10px 0 2px 15px;
	}

	view {
		width: auto;
		height: auto;
	}

	.swipe-action {
		&__content {
			padding: 25rpx 0;

			&__text {
				font-size: 15px;
				color: $u-main-color;
				padding-left: 30rpx;
			}
		}
	}
</style>
