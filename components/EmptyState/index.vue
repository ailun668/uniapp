<template>
  <view class="empty-state">
    <!-- 图标或图片 -->
    <view class="empty-icon">
      <image
        v-if="image"
        :src="image"
        mode="aspectFit"
        class="empty-image"
      ></image>
      <u-icon
        v-else
        :name="icon"
        :size="iconSize"
        :color="iconColor"
      ></u-icon>
    </view>

    <!-- 提示文字 -->
    <view class="empty-text">
      <text class="empty-title">{{ title }}</text>
      <text v-if="description" class="empty-desc">{{ description }}</text>
    </view>

    <!-- 操作按钮 -->
    <view class="empty-action" v-if="showButton">
      <u-button
        :type="buttonType"
        :text="buttonText"
        @click="handleClick"
        size="normal"
      ></u-button>
    </view>
  </view>
</template>

<script>
/**
 * @component EmptyState
 * @description 空状态组件,用于展示无数据、无网络等状态
 * @author AI Developer
 * @date 2025-12-17
 *
 * @property {String} icon - 图标名称(uView图标)
 * @property {String} image - 自定义图片URL,优先级高于icon
 * @property {Number} iconSize - 图标大小,默认120
 * @property {String} iconColor - 图标颜色,默认#c0c4cc
 * @property {String} title - 标题文字,默认"暂无数据"
 * @property {String} description - 描述文字(可选)
 * @property {Boolean} showButton - 是否显示按钮,默认false
 * @property {String} buttonText - 按钮文字,默认"重新加载"
 * @property {String} buttonType - 按钮类型,默认"primary"
 *
 * @event {Function} click - 点击按钮时触发
 */
export default {
  name: 'EmptyState',

  props: {
    /**
     * 图标名称
     */
    icon: {
      type: String,
      default: 'empty-page'
    },

    /**
     * 自定义图片URL
     */
    image: {
      type: String,
      default: ''
    },

    /**
     * 图标大小
     */
    iconSize: {
      type: Number,
      default: 120
    },

    /**
     * 图标颜色
     */
    iconColor: {
      type: String,
      default: '#c0c4cc'
    },

    /**
     * 标题文字
     */
    title: {
      type: String,
      default: '暂无数据'
    },

    /**
     * 描述文字
     */
    description: {
      type: String,
      default: ''
    },

    /**
     * 是否显示按钮
     */
    showButton: {
      type: Boolean,
      default: false
    },

    /**
     * 按钮文字
     */
    buttonText: {
      type: String,
      default: '重新加载'
    },

    /**
     * 按钮类型
     */
    buttonType: {
      type: String,
      default: 'primary'
    }
  },

  methods: {
    /**
     * 处理按钮点击事件
     * @description 向父组件传递点击事件
     */
    handleClick() {
      this.$emit('click')
    }
  }
}
</script>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 60rpx;
  min-height: 400rpx;

  .empty-icon {
    margin-bottom: 40rpx;

    .empty-image {
      width: 240rpx;
      height: 240rpx;
    }
  }

  .empty-text {
    text-align: center;

    .empty-title {
      display: block;
      font-size: 28rpx;
      color: #909399;
      margin-bottom: 16rpx;
    }

    .empty-desc {
      display: block;
      font-size: 24rpx;
      color: #c0c4cc;
      line-height: 36rpx;
    }
  }

  .empty-action {
    margin-top: 40rpx;
  }
}
</style>
