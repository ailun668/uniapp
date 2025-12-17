<template>
  <view class="agreement-page">
    <view class="agreement-content">
      <view class="agreement-title">飞猪优选隐私政策</view>
      <view class="agreement-date">生效日期：2025-12-17</view>

      <view class="agreement-section">
        <view class="section-title">一、引言</view>
        <view class="section-content">
          <text>飞猪优选（以下简称"我们"）非常重视用户的隐私保护。本隐私政策说明了我们如何收集、使用、存储和保护您的个人信息。在使用我们的服务前，请仔细阅读本隐私政策。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">二、信息收集</view>
        <view class="section-content">
          <text>我们可能收集以下信息：</text>
          <text>1. 账户信息：微信昵称、头像、OpenID等。</text>
          <text>2. 订单信息：订单详情、收货地址、联系方式等。</text>
          <text>3. 设备信息：设备型号、操作系统、唯一设备标识符等。</text>
          <text>4. 日志信息：访问时间、访问页面、IP地址等。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">三、信息使用</view>
        <view class="section-content">
          <text>我们使用收集的信息用于：</text>
          <text>1. 提供、维护和改进我们的服务。</text>
          <text>2. 处理您的订单和交易。</text>
          <text>3. 向您发送重要通知，如订单状态更新。</text>
          <text>4. 进行数据分析，优化用户体验。</text>
          <text>5. 防范欺诈和保障账户安全。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">四、信息共享</view>
        <view class="section-content">
          <text>我们承诺：</text>
          <text>1. 不会向第三方出售、出租或交易您的个人信息。</text>
          <text>2. 仅在以下情况下共享信息：</text>
          <text>   - 获得您的明确同意；</text>
          <text>   - 法律法规要求；</text>
          <text>   - 为提供服务需要（如物流配送）。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">五、信息安全</view>
        <view class="section-content">
          <text>我们采用行业标准的安全措施保护您的个人信息：</text>
          <text>1. 数据加密传输和存储。</text>
          <text>2. 访问权限控制。</text>
          <text>3. 定期安全审计。</text>
          <text>4. 员工安全培训。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">六、Cookie和类似技术</view>
        <view class="section-content">
          <text>我们可能使用Cookie和类似技术来：</text>
          <text>1. 记住您的登录状态。</text>
          <text>2. 分析服务使用情况。</text>
          <text>3. 提供个性化内容。</text>
          <text>您可以通过浏览器设置管理Cookie，但这可能影响部分功能的使用。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">七、您的权利</view>
        <view class="section-content">
          <text>您对自己的个人信息享有以下权利：</text>
          <text>1. 访问权：查看我们持有的您的个人信息。</text>
          <text>2. 更正权：更正不准确的个人信息。</text>
          <text>3. 删除权：要求删除您的个人信息。</text>
          <text>4. 撤回同意：撤回之前给予的授权同意。</text>
          <text>5. 投诉权：向监管部门投诉我们的数据处理行为。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">八、未成年人保护</view>
        <view class="section-content">
          <text>1. 我们的服务主要面向成年人。</text>
          <text>2. 如您是未成年人，请在监护人同意和指导下使用我们的服务。</text>
          <text>3. 如我们发现收集了未成年人的个人信息，将尽快删除。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">九、信息存储</view>
        <view class="section-content">
          <text>1. 您的个人信息将存储在中华人民共和国境内。</text>
          <text>2. 我们仅在必要期间内保留您的个人信息。</text>
          <text>3. 超出保留期限后，我们将删除或匿名化处理您的个人信息。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">十、隐私政策更新</view>
        <view class="section-content">
          <text>我们可能不定期更新本隐私政策。更新后的政策将在小程序内公布，继续使用服务即视为接受更新后的政策。</text>
        </view>
      </view>

      <view class="agreement-section">
        <view class="section-title">十一、联系我们</view>
        <view class="section-content">
          <text>如您对本隐私政策有任何疑问或需要行使相关权利，可通过以下方式联系我们：</text>
          <text>客服电话：400-XXX-XXXX</text>
          <text>客服邮箱：privacy@feizhu.com</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
/**
 * @page PrivacyPolicy
 * @description 隐私政策页面,展示飞猪优选隐私保护政策内容
 * @author AI Developer
 * @date 2025-12-17
 */
export default {
  name: 'PrivacyPolicy',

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

