<template>
	<view>
		啊啊啊啊啊啊啊啊啊啊啊啊啊啊
		<u-button type="primary" text="页面跳转" @click="navigateTo3()"></u-button>

	</view>
</template>

<script>
	export default {
		data() {
			return {

			}
		},
		methods: {
			navigateTo3() {
				uni.navigateTo({
					url: '/pages/my/abcd'
				});
			}
		}
	}
</script>

<style>

</style>
