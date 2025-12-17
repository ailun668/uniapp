/**
 * @module API
 * @description API模块入口文件,统一导出所有API接口
 * @author AI Developer
 * @date 2025-12-17
 */

import * as user from './user.js'
import * as goods from './goods.js'
import * as order from './order.js'
import * as common from './common.js'

export default {
  user,
  goods,
  order,
  common
}
