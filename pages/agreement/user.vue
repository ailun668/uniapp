<template>
  <view class="agreement-page">
    <view class="agreement-content">
      <view class="agreement-title">飞猪优选用户协议</view>
      <view class="agreement-date">生效日期：2025-12-17</view>

      <view class="agreement-section">
        <view class="section-title">一、协议的接受</view>
        <view class="section-content">
          <text>欢迎使用飞猪优选小程序！在使用我们的服务之前，请仔细阅读本用户协议。当您注册、登录、使用（以下统称"使用"）飞猪优选小程序时，即表示您已阅读、理解并同意接受本协议的全部内容。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">二、服务说明</view>
        <view class="section-content">
          <text>1. 飞猪优选是一个电商购物平台，为用户提供商品浏览、购买、订单管理等服务。</text>
          <text>2. 我们致力于为用户提供优质的商品和便捷的购物体验。</text>
          <text>3. 用户在使用服务时，应当遵守相关法律法规，不得利用本服务从事违法违规活动。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">三、用户账户</view>
        <view class="section-content">
          <text>1. 用户可以通过微信授权登录的方式注册账户。</text>
          <text>2. 用户应当妥善保管账户信息，对账户下的所有行为负责。</text>
          <text>3. 如发现账户被盗用或存在安全风险，请立即通知我们。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">四、商品信息</view>
        <view class="section-content">
          <text>1. 我们努力确保商品信息的准确性，但不对商品信息的绝对准确性做出保证。</text>
          <text>2. 商品图片仅供参考，实际商品以实物为准。</text>
          <text>3. 商品价格可能随时调整，最终价格以订单确认时的价格为准。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">五、订单与支付</view>
        <view class="section-content">
          <text>1. 用户下单后，订单即成立。我们将在收到您的订单后尽快处理。</text>
          <text>2. 支付方式包括但不限于微信支付等。</text>
          <text>3. 订单一旦支付成功，即表示您同意购买该商品。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">六、退换货政策</view>
        <view class="section-content">
          <text>1. 商品支持7天无理由退货（特殊商品除外）。</text>
          <text>2. 退货商品需保持原包装完好，不影响二次销售。</text>
          <text>3. 具体退换货流程请参考订单详情页面的说明。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">七、用户行为规范</view>
        <view class="section-content">
          <text>1. 用户不得发布虚假、误导性信息。</text>
          <text>2. 用户不得利用本服务从事任何违法违规活动。</text>
          <text>3. 用户应当尊重其他用户的合法权益，不得恶意评价、骚扰他人。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">八、知识产权</view>
        <view class="section-content">
          <text>1. 飞猪优选小程序的所有内容，包括但不限于文字、图片、商标等，均受知识产权法保护。</text>
          <text>2. 未经授权，用户不得复制、传播或使用我们的知识产权内容。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">九、免责声明</view>
        <view class="section-content">
          <text>1. 因不可抗力导致的服务中断或数据丢失，我们不承担责任。</text>
          <text>2. 用户因违反本协议或相关法律法规造成的损失，由用户自行承担。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">十、协议修改</view>
        <view class="section-content">
          <text>我们有权根据业务发展需要修改本协议。修改后的协议将在小程序内公布，继续使用服务即视为接受修改后的协议。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">十一、联系我们</view>
        <view class="section-content">
          <text>如您对本协议有任何疑问，可通过以下方式联系我们：</text>
          <text>客服电话：400-XXX-XXXX</text>
          <text>客服邮箱：service@feizhu.com</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
/**
 * @page UserAgreement
 * @description 用户协议页面,展示飞猪优选用户服务协议内容
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'UserAgreement',

  data() {
    return {}
  },

  onLoad() {
    // 页面加载
  }
}
</script>

<style lang="scss" scoped>
.agreement-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 30rpx;

  .agreement-content {
    background-color: #fff;
    border-radius: 20rpx;
    padding: 40rpx 30rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);

    .agreement-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #303133;
      text-align: center;
      margin-bottom: 20rpx;
    }

    .agreement-date {
      font-size: 24rpx;
      color: #909399;
      text-align: center;
      margin-bottom: 40rpx;
    }

    .agreement-section {
      margin-bottom: 40rpx;

      &:last-child {
        margin-bottom: 0;
      }

      .section-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #303133;
        margin-bottom: 20rpx;
      }

      .section-content {
        display: flex;
        flex-direction: column;
        gap: 16rpx;

        text {
          font-size: 28rpx;
          color: #606266;
          line-height: 44rpx;
          display: block;
        }
      }
    }
  }
}
</style>

