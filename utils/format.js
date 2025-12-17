/**
 * @module FormatUtils
 * @description 数据格式化工具函数
 * @author AI Developer
 * @date 2025-12-17
 */

/**
 * 格式化价格
 * @param {Number} price - 价格
 * @param {String} symbol - 货币符号
 * @returns {String} 格式化后的价格字符串
 * @example formatPrice(9999) => "¥9999.00"
 */
export const formatPrice = (price, symbol = '¥') => {
  if (typeof price !== 'number') return symbol + '0.00'
  return symbol + price.toFixed(2)
}

/**
 * 格式化销量
 * @param {Number} sales - 销量
 * @returns {String} 格式化后的销量字符串
 * @example formatSales(1234) => "1.2千"
 * @example formatSales(12345) => "1.2万"
 */
export const formatSales = (sales) => {
  if (typeof sales !== 'number') return '0'
  if (sales < 1000) return sales.toString()
  if (sales < 10000) return (sales / 1000).toFixed(1) + '千'
  return (sales / 10000).toFixed(1) + '万'
}

/**
 * 格式化时间
 * @param {String|Number|Date} time - 时间
 * @param {String} format - 格式模板
 * @returns {String} 格式化后的时间字符串
 * @example formatTime(new Date(), 'YYYY-MM-DD') => "2025-12-17"
 */
export const formatTime = (time, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!time) return ''

  const date = new Date(time)
  if (isNaN(date.getTime())) return ''

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  const second = String(date.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hour)
    .replace('mm', minute)
    .replace('ss', second)
}

/**
 * 手机号脱敏
 * @param {String} mobile - 手机号
 * @returns {String} 脱敏后的手机号
 * @example formatMobile('13800138000') => "138****8000"
 */
export const formatMobile = (mobile) => {
  if (!mobile || mobile.length !== 11) return mobile
  return mobile.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 地址拼接
 * @param {Object} address - 地址对象
 * @param {String} address.province - 省份
 * @param {String} address.city - 城市
 * @param {String} address.district - 区县
 * @param {String} address.detail - 详细地址
 * @returns {String} 完整地址字符串
 * @example formatAddress({province: '广东省', city: '深圳市', district: '南山区', detail: '科技园'}) => "广东省深圳市南山区科技园"
 */
export const formatAddress = (address) => {
  if (!address) return ''
  const { province = '', city = '', district = '', detail = '' } = address
  return `${province}${city}${district}${detail}`
}

/**
 * 格式化倒计时
 * @param {Number} seconds - 秒数
 * @returns {String} 格式化后的倒计时字符串
 * @example formatCountdown(3661) => "01:01:01"
 */
export const formatCountdown = (seconds) => {
  if (typeof seconds !== 'number' || seconds < 0) return '00:00:00'

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  return [hours, minutes, secs]
    .map(v => String(v).padStart(2, '0'))
    .join(':')
}

/**
 * 格式化文件大小
 * @param {Number} bytes - 字节数
 * @returns {String} 格式化后的文件大小
 * @example formatFileSize(1024) => "1.00 KB"
 */
export const formatFileSize = (bytes) => {
  if (typeof bytes !== 'number' || bytes < 0) return '0 B'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = bytes
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  return `${size.toFixed(2)} ${units[unitIndex]}`
}

/**
 * 格式化百分比
 * @param {Number} value - 数值
 * @param {Number} total - 总数
 * @param {Number} decimals - 小数位数
 * @returns {String} 格式化后的百分比
 * @example formatPercent(25, 100) => "25.00%"
 */
export const formatPercent = (value, total, decimals = 2) => {
  if (typeof value !== 'number' || typeof total !== 'number' || total === 0) {
    return '0.00%'
  }

  const percent = (value / total) * 100
  return `${percent.toFixed(decimals)}%`
}

/**
 * 数字千分位格式化
 * @param {Number} num - 数字
 * @returns {String} 格式化后的数字字符串
 * @example formatNumber(1234567) => "1,234,567"
 */
export const formatNumber = (num) => {
  if (typeof num !== 'number') return '0'
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
