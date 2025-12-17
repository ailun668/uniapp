/**
 * @module GoodsAPI
 * @description 商品相关API接口
 * @author AI Developer
 * @date 2025-12-17
 */

const http = uni.$u.http

/**
 * 获取首页数据
 * @returns {Promise} 返回首页数据,包含轮播图、分类、秒杀、推荐商品等
 */
export const getHomepage = () => {
  return http.get('/api/homepage', {
    custom: {
      auth: false
    }
  })
}

/**
 * 获取商品列表
 * @param {Object} params - 查询参数
 * @param {Number} params.page - 页码
 * @param {Number} params.pageSize - 每页数量
 * @param {Number} params.categoryId - 分类ID(可选)
 * @param {String} params.sort - 排序方式: default-默认, sales-销量, price_asc-价格升序, price_desc-价格降序
 * @returns {Promise} 返回商品列表和总数
 */
export const getProductList = (params) => {
  return http.get('/api/products', {
    params,
    custom: {
      auth: false
    }
  })
}

/**
 * 获取商品详情
 * @param {Number} id - 商品ID
 * @returns {Promise} 返回商品详细信息
 */
export const getProductDetail = (id) => {
  return http.get(`/api/products/${id}`, {
    custom: {
      auth: false
    }
  })
}

/**
 * 获取分类列表
 * @param {Number} parentId - 父级分类ID,0表示获取一级分类
 * @returns {Promise} 返回分类列表
 */
export const getCategoryList = (parentId = 0) => {
  return http.get('/api/categories', {
    params: { parentId },
    custom: {
      auth: false
    }
  })
}

/**
 * 搜索商品
 * @param {Object} params - 搜索参数
 * @param {String} params.keyword - 搜索关键词
 * @param {Number} params.page - 页码
 * @param {Number} params.pageSize - 每页数量
 * @param {String} params.sort - 排序方式
 * @returns {Promise} 返回搜索结果
 */
export const searchProducts = (params) => {
  return http.get('/api/search', {
    params,
    custom: {
      auth: false
    }
  })
}

/**
 * 获取搜索建议
 * @param {String} keyword - 搜索关键词
 * @returns {Promise} 返回搜索建议列表
 */
export const getSearchSuggest = (keyword) => {
  return http.get('/api/search/suggest', {
    params: { keyword },
    custom: {
      auth: false
    }
  })
}

/**
 * 获取热门搜索词
 * @returns {Promise} 返回热门搜索词列表
 */
export const getHotSearch = () => {
  return http.get('/api/search/hot', {
    custom: {
      auth: false
    }
  })
}

/**
 * 获取商品评价列表
 * @param {Number} productId - 商品ID
 * @param {Number} page - 页码
 * @param {Number} pageSize - 每页数量
 * @param {String} type - 评价类型: all-全部, good-好评, medium-中评, bad-差评
 * @returns {Promise} 返回评价列表和统计信息
 */
export const getComments = (productId, page = 1, pageSize = 10, type = 'all') => {
  return http.get('/api/comments', {
    params: { productId, page, pageSize, type },
    custom: {
      auth: false
    }
  })
}

/**
 * 获取秒杀活动列表
 * @returns {Promise} 返回秒杀活动列表
 */
export const getFlashSaleList = () => {
  return http.get('/api/flashsale/list', {
    custom: {
      auth: false
    }
  })
}
