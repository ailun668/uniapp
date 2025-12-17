<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			//判断云开发
			if(!wx.cloud){
				console.log("请使用云开发")
			}else{
				console.log('云开发路径');
				// wx.cloud.init({
				// 	env:'ynclound-',
				// 	traceUser:true,
				// });
			}
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	@import "@/uni_modules/uview-ui/index.scss";
	/*每个页面公共css */
	// @import url("@/static/css/global.css");
</style>
