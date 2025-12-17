<template>
	<view class="content1" style="margin:20rpx;">
		<view class="border3">ccc.VUE {{ceshi}}===</view>
		<!-- <button type="default" @click="zigaibian('/pages/about/about')">页面</button> -->
		<u-button type="primary" :plain="true" @click="zigaibian()" text="子改变父亲"></u-button>
		<u-button type="primary" :plain="true" @click="zigaibian3()" text="子改变父亲3"></u-button>

		<u-button type="primary" shape="circle" text="页面跳转" @click="gotourl('/pages/my/abcd')"></u-button>
	</view>
</template>

<script>
	export default {
		name: 'content1',
		props: {
			ceshi: {
				type: String,
				required: true
			},
		},

		inject: ['message'],
		data() {
			return {
				title: 'Hello',
				abc: {
					background: 'black',
					color: '#fff'
				}
			}
		},
		onLoad() {

		},
		methods: {
			//子改变父亲
			zigaibian(e) {
				this.$parent.zujianchuanzhi += "子改变父亲";
			},
			zigaibian3() {
				this.$emit('gaibianni')
			},
			//页面跳转
			gotourl(e) {
				uni.navigateTo({
					url: e
				});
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
