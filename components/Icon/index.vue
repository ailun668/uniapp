<template>
  <image
    v-if="iconSrc"
    :src="iconSrc"
    :style="iconStyle"
    :mode="mode"
    class="custom-icon"
    @click="handleClick"
  ></image>
  <u-icon
    v-else
    :name="name"
    :size="size"
    :color="color"
    @click="handleClick"
  ></u-icon>
</template>

<script>
import { getIconPath } from '@/config/icons.js'

/**
 * @component Icon
 * @description 自定义图标组件,支持 uView 图标和 Flaticon 图片图标
 * @author AI Developer
 * @date 2025-12-17
 *
 * @property {String} name - 图标名称（从 config/icons.js 配置中读取）
 * @property {String} src - 图标图片地址（优先使用，支持 Flaticon）
 * @property {Number|String} size - 图标大小（单位rpx）
 * @property {String} color - 图标颜色（仅对 uView 图标有效）
 * @property {String} mode - 图片裁剪模式，默认 aspectFit
 *
 * @event {Function} click - 点击图标时触发
 */
export default {
  name: 'Icon',

  props: {
    /**
     * 图标名称（从配置文件读取）
     */
    name: {
      type: String,
      default: ''
    },

    /**
     * 图标图片地址（优先使用，支持本地路径、网络地址）
     */
    src: {
      type: String,
      default: ''
    },

    /**
     * 图标大小（单位rpx）
     */
    size: {
      type: [Number, String],
      default: 48
    },

    /**
     * 图标颜色（仅对 uView 图标有效）
     */
    color: {
      type: String,
      default: '#303133'
    },

    /**
     * 图片裁剪模式
     */
    mode: {
      type: String,
      default: 'aspectFit'
    }
  },

  computed: {
    /**
     * 图标样式
     * @returns {Object}
     */
    iconStyle() {
      return {
        width: this.size + 'rpx',
        height: this.size + 'rpx'
      }
    },

    /**
     * 获取实际的图标源
     * @returns {String} 图标路径
     */
    iconSrc() {
      // 优先使用传入的 src
      if (this.src) {
        return this.src
      }

      // 从配置文件中获取图标路径
      if (this.name) {
        const configPath = getIconPath(this.name)
        if (configPath) {
          return configPath
        }
      }

      return ''
    }
  },

  methods: {
    /**
     * 处理点击事件
     */
    handleClick() {
      this.$emit('click')
    }
  }
}
</script>

<style lang="scss" scoped>
.custom-icon {
  display: inline-block;
  vertical-align: middle;
}
</style>
