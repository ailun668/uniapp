/**
 * @module ValidateUtils
 * @description 表单验证工具函数
 * @author AI Developer
 * @date 2025-12-17
 */

/**
 * 验证手机号
 * @param {String} mobile - 手机号
 * @returns {Boolean} 验证结果
 */
export const validateMobile = (mobile) => {
  return /^1[3-9]\d{9}$/.test(mobile)
}

/**
 * 验证邮箱
 * @param {String} email - 邮箱
 * @returns {Boolean} 验证结果
 */
export const validateEmail = (email) => {
  return /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(email)
}

/**
 * 验证身份证号
 * @param {String} idCard - 身份证号
 * @returns {Boolean} 验证结果
 */
export const validateIdCard = (idCard) => {
  return /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/.test(idCard)
}

/**
 * 验证邮政编码
 * @param {String} postalCode - 邮政编码
 * @returns {Boolean} 验证结果
 */
export const validatePostalCode = (postalCode) => {
  return /^\d{6}$/.test(postalCode)
}

/**
 * 验证URL
 * @param {String} url - URL地址
 * @returns {Boolean} 验证结果
 */
export const validateUrl = (url) => {
  return /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(url)
}

/**
 * 验证数字
 * @param {String} value - 值
 * @returns {Boolean} 验证结果
 */
export const validateNumber = (value) => {
  return /^\d+(\.\d+)?$/.test(value)
}

/**
 * 验证整数
 * @param {String} value - 值
 * @returns {Boolean} 验证结果
 */
export const validateInteger = (value) => {
  return /^\d+$/.test(value)
}

/**
 * 验证中文
 * @param {String} value - 值
 * @returns {Boolean} 验证结果
 */
export const validateChinese = (value) => {
  return /^[\u4e00-\u9fa5]+$/.test(value)
}

/**
 * 验证字符串长度
 * @param {String} value - 值
 * @param {Number} min - 最小长度
 * @param {Number} max - 最大长度
 * @returns {Boolean} 验证结果
 */
export const validateLength = (value, min, max) => {
  const len = value ? value.length : 0
  return len >= min && len <= max
}

/**
 * 验证密码强度
 * @param {String} password - 密码
 * @returns {Object} 验证结果 {valid: Boolean, strength: String}
 */
export const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return { valid: false, strength: 'weak', message: '密码长度至少6位' }
  }

  let strength = 0

  // 包含小写字母
  if (/[a-z]/.test(password)) strength++
  // 包含大写字母
  if (/[A-Z]/.test(password)) strength++
  // 包含数字
  if (/\d/.test(password)) strength++
  // 包含特殊字符
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

  const strengthLevels = ['weak', 'weak', 'medium', 'strong', 'very-strong']

  return {
    valid: strength >= 2,
    strength: strengthLevels[strength],
    message: strength >= 2 ? '密码强度符合要求' : '密码强度过弱,建议包含字母、数字和特殊字符'
  }
}

/**
 * 验证银行卡号
 * @param {String} cardNo - 银行卡号
 * @returns {Boolean} 验证结果
 */
export const validateBankCard = (cardNo) => {
  return /^\d{16,19}$/.test(cardNo)
}

/**
 * 验证是否为空
 * @param {Any} value - 值
 * @returns {Boolean} 是否为空
 */
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}
