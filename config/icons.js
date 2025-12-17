/**
 * @module IconConfig
 * @description 图标配置文件 - 集中管理应用中使用的图标
 * @author AI Developer
 * @date 2025-12-17
 *
 * 使用说明:
 * 1. 从 https://www.flaticon.com/ 下载图标
 * 2. 将图标放到 /static/icons/ 目录
 * 3. 在此文件配置图标路径
 * 4. 在组件中使用: <Icon src="home" size="48" />
 */

/**
 * 图标基础路径
 */
const ICON_BASE_PATH = '/static/icons/'

/**
 * 图标配置映射表
 * @description 将图标名称映射到实际文件路径或在线URL
 *
 * 使用说明:
 * 1. 优先使用本地图标（放在 /static/icons/ 目录）
 * 2. 如果本地没有图标，会使用下方配置的在线 URL
 * 3. 从 https://www.flaticon.com/ 下载图标后替换对应的 URL 为本地路径
 */
export const ICONS = {
  // 底部导航栏图标 - 临时使用在线图标（请从 Flaticon 下载替换）
  'home': 'https://cdn-icons-png.flaticon.com/128/1946/1946436.png',
  'home-fill': 'https://cdn-icons-png.flaticon.com/128/1946/1946488.png',
  'heart': 'https://cdn-icons-png.flaticon.com/128/1077/1077035.png',
  'heart-fill': 'https://cdn-icons-png.flaticon.com/128/1077/1077086.png',
  'shopping-cart': 'https://cdn-icons-png.flaticon.com/128/263/263142.png',
  'shopping-cart-fill': 'https://cdn-icons-png.flaticon.com/128/263/263142.png',
  'user': 'https://cdn-icons-png.flaticon.com/128/1144/1144760.png',
  'user-fill': 'https://cdn-icons-png.flaticon.com/128/1144/1144760.png',

  // 功能图标 - 临时使用在线图标（请从 Flaticon 下载替换）
  'share': 'https://cdn-icons-png.flaticon.com/128/929/929468.png',
  'search': 'https://cdn-icons-png.flaticon.com/128/622/622669.png',
  'close': 'https://cdn-icons-png.flaticon.com/128/1828/1828778.png',
  'arrow-right': 'https://cdn-icons-png.flaticon.com/128/271/271228.png',
  'arrow-left': 'https://cdn-icons-png.flaticon.com/128/271/271220.png',
  'arrow-down': 'https://cdn-icons-png.flaticon.com/128/271/271239.png',
  'arrow-up': 'https://cdn-icons-png.flaticon.com/128/271/271210.png',
  'plus': 'https://cdn-icons-png.flaticon.com/128/1237/1237946.png',
  'minus': 'https://cdn-icons-png.flaticon.com/128/1828/1828906.png',
  'delete': 'https://cdn-icons-png.flaticon.com/128/3096/3096687.png',
  'edit': 'https://cdn-icons-png.flaticon.com/128/1159/1159633.png',
  'check': 'https://cdn-icons-png.flaticon.com/128/190/190411.png',
  'location': 'https://cdn-icons-png.flaticon.com/128/684/684908.png',
  'phone': 'https://cdn-icons-png.flaticon.com/128/455/455705.png',
  'message': 'https://cdn-icons-png.flaticon.com/128/1370/1370907.png',
  'camera': 'https://cdn-icons-png.flaticon.com/128/483/483356.png',
  'image': 'https://cdn-icons-png.flaticon.com/128/739/739249.png',
  'star': 'https://cdn-icons-png.flaticon.com/128/1828/1828884.png',
  'star-fill': 'https://cdn-icons-png.flaticon.com/128/1828/1828970.png',

  // 授权登录页面图标
  'checkbox-mark': 'https://cdn-icons-png.flaticon.com/128/190/190411.png',
  'check-circle': 'https://cdn-icons-png.flaticon.com/128/5290/5290058.png',
  'lock-fill': 'https://cdn-icons-png.flaticon.com/128/3064/3064155.png',
  'weixin-fill': 'https://cdn-icons-png.flaticon.com/128/3670/3670051.png',
  'wechat': 'https://cdn-icons-png.flaticon.com/128/3670/3670051.png',

  // 如需添加更多图标，从 Flaticon 下载后添加到此处:
  // 本地路径示例: 'custom-icon': `${ICON_BASE_PATH}custom-icon.png`,
  // 在线 URL 示例: 'custom-icon': 'https://cdn-icons-png.flaticon.com/512/xxx/xxx.png',
}

/**
 * 获取图标路径
 * @param {String} iconName - 图标名称
 * @returns {String} 图标路径
 */
export const getIconPath = (iconName) => {
  return ICONS[iconName] || ''
}

/**
 * 添加自定义图标
 * @param {String} name - 图标名称
 * @param {String} path - 图标路径
 */
export const addIcon = (name, path) => {
  ICONS[name] = path
}

/**
 * 批量添加图标
 * @param {Object} icons - 图标对象 { name: path, ... }
 */
export const addIcons = (icons) => {
  Object.assign(ICONS, icons)
}

export default {
  ICONS,
  getIconPath,
  addIcon,
  addIcons
}
