/**
 * @module CommonAPI
 * @description 通用API接口
 * @author AI Developer
 * @date 2025-12-17
 */

const http = uni.$u.http

/**
 * 上传图片
 * @param {String} filePath - 本地文件路径
 * @returns {Promise} 返回图片URL
 */
export const uploadImage = (filePath) => {
  return http.upload('/api/upload/image', {
    filePath,
    name: 'file',
    custom: {
      auth: true
    }
  })
}

/**
 * 获取系统配置
 * @returns {Promise} 返回系统配置信息
 */
export const getSystemConfig = () => {
  return http.get('/api/config', {
    custom: {
      auth: false
    }
  })
}

/**
 * 意见反馈
 * @param {Object} data - 反馈信息
 * @param {String} data.type - 反馈类型
 * @param {String} data.content - 反馈内容
 * @param {Array} data.images - 图片数组(可选)
 * @returns {Promise} 返回提交结果
 */
export const submitFeedback = (data) => {
  return http.post('/api/feedback', data, {
    custom: {
      auth: true,
      toast: true
    }
  })
}

/**
 * 获取省市区数据
 * @param {Number} parentId - 父级ID,0表示获取省份
 * @returns {Promise} 返回地区列表
 */
export const getRegions = (parentId = 0) => {
  return http.get('/api/regions', {
    params: { parentId },
    custom: {
      auth: false
    }
  })
}
