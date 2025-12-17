<template>
	<view class="content">
		<image class="logo" src="/static/logo.png"></image>
		vvvvvvvvvvvvvvvv
	</view>
</template>

<script>
	import axios from './children/axios.vue'
	
	export default {
		components: {
			axios,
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
					url: 'https://cdn.uviewui.com/uview/resources/video.mp4',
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
				this.zujianchuanzhi = "我被盖板了====="
			},
			change() {},
			click() {

			},
			toBaseInfo() {
				uni.$u.route({
					url: ''
				});
			}

		},
		computed: {
			ccc: function() {
				return this.istrue;
			}
		},
		onPageScroll(e) {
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
		width: 100%;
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
