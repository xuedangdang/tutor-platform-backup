/**
 * 家教平台 - 统一API接口层
 *
 * 开发模式：USE_MOCK = true 时使用 mock.js 的模拟数据
 * 生产模式：USE_MOCK = false 时调用 wx.request 请求真实后端
 *
 * 每个函数都附有 JSDoc 注释，作为前后端接口文档
 */

const USE_MOCK = true

const mock = require('./mock')

// ==================== 请求封装 ====================

/**
 * 通用 wx.request 封装
 * @param {string} method - GET | POST | PUT | DELETE
 * @param {string} url - 接口路径
 * @param {object} data - 请求参数
 * @returns {Promise<any>}
 */
function request(method, url, data) {
  return new Promise((resolve, reject) => {
    const app = getApp()
    wx.request({
      url: `https://api.example.com/v1${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': app.globalData.token ? `Bearer ${app.globalData.token}` : ''
      },
      success(res) {
        if (res.statusCode === 200 && res.data.code === 0) {
          resolve(res.data.data)
        } else if (res.statusCode === 401) {
          reject({ code: 401, message: '登录已过期，请重新登录' })
        } else {
          reject({ code: res.data.code || res.statusCode, message: res.data.message || '请求失败' })
        }
      },
      fail(err) {
        reject({ code: -1, message: '网络异常，请重试', error: err })
      }
    })
  })
}

// ==================== Auth 认证 ====================

/**
 * 发送短信验证码
 * POST /api/auth/send-code
 * @param {string} phone - 11位手机号
 * @returns {Promise<{success: boolean}>}
 */
function sendVerifyCode(phone) {
  if (USE_MOCK) return mock.mockSendVerifyCode(phone)
  return request('POST', '/auth/send-code', { phone })
}

/**
 * 手机号+验证码登录
 * POST /api/auth/login
 * @param {string} phone
 * @param {string} code - 6位验证码
 * @returns {Promise<{
 *   token: string,
 *   isNewUser: boolean,
 *   userId: string,
 *   role: string | null,
 *   profile: object | null
 * }>}
 */
function login(phone, code) {
  if (USE_MOCK) return mock.mockLogin(phone, code)
  return request('POST', '/auth/login', { phone, code })
}

/**
 * 首次登录设置角色和基本信息
 * POST /api/auth/set-role
 * @param {string} role - 'teacher' | 'parent'
 * @param {object} basicInfo - { name, avatar? }
 * @returns {Promise<{profile: object}>}
 */
function setInitialRole(role, basicInfo) {
  if (USE_MOCK) return mock.mockSetInitialRole(role, basicInfo)
  return request('POST', '/auth/set-role', { role, ...basicInfo })
}

// ==================== User 用户 ====================

/**
 * 获取当前用户完整信息
 * GET /api/user/profile
 * @returns {Promise<object>}
 */
function getProfile() {
  if (USE_MOCK) return mock.mockGetProfile()
  return request('GET', '/user/profile')
}

/**
 * 更新用户信息
 * PUT /api/user/profile
 * @param {object} updates - 要更新的字段
 * @returns {Promise<{profile: object}>}
 */
function updateProfile(updates) {
  if (USE_MOCK) return mock.mockUpdateProfile(updates)
  return request('PUT', '/user/profile', updates)
}

// ==================== Teachers 老师 ====================

/**
 * 老师列表（分页+筛选）
 * GET /api/teachers
 * @param {object} params
 * @param {string} [params.subject] - 科目筛选
 * @param {string} [params.grade] - 年级筛选
 * @param {number} [params.priceMin] - 最低时薪
 * @param {number} [params.priceMax] - 最高时薪
 * @param {number} [params.ratingMin] - 最低评分
 * @param {string} [params.sort] - 排序：default | price_asc | price_desc | rating
 * @param {number} [params.page=1]
 * @param {number} [params.pageSize=15]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getTeachers(params) {
  if (USE_MOCK) return mock.mockGetTeachers(params)
  return request('GET', '/teachers', params)
}

/**
 * 老师详情
 * GET /api/teachers/:id
 * @param {string} id
 * @returns {Promise<object>} 含基本信息、科目价格、评价等
 */
function getTeacherDetail(id) {
  if (USE_MOCK) return mock.mockGetTeacherDetail(id)
  return request('GET', `/teachers/${id}`)
}

/**
 * 老师评价列表
 * GET /api/teachers/:id/reviews
 * @param {string} id
 * @param {number} [page=1]
 * @param {number} [pageSize=10]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getTeacherReviews(id, page, pageSize) {
  if (USE_MOCK) return mock.mockGetTeacherReviews(id, page, pageSize)
  return request('GET', `/teachers/${id}/reviews`, { page, pageSize })
}

// ==================== Demands 需求 ====================

/**
 * 需求列表（分页+筛选）
 * GET /api/demands
 * @param {object} params
 * @param {string} [params.subject]
 * @param {string} [params.grade]
 * @param {string} [params.area]
 * @param {number} [params.budgetMin]
 * @param {number} [params.budgetMax]
 * @param {string} [params.sort] - latest | budget_desc | budget_asc
 * @param {number} [params.page=1]
 * @param {number} [params.pageSize=15]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getDemands(params) {
  if (USE_MOCK) return mock.mockGetDemands(params)
  return request('GET', '/demands', params)
}

/**
 * 需求详情
 * GET /api/demands/:id
 * @param {string} id
 * @returns {Promise<object>}
 */
function getDemandDetail(id) {
  if (USE_MOCK) return mock.mockGetDemandDetail(id)
  return request('GET', `/demands/${id}`)
}

/**
 * 发布家教需求（仅家长）
 * POST /api/demands
 * @param {object} data
 * @param {string} data.subject - 科目
 * @param {string} data.grade - 年级
 * @param {string} data.location - 地区
 * @param {number} data.budgetMin - 最低预算
 * @param {number} data.budgetMax - 最高预算
 * @param {string} data.schedule - 上课时间
 * @param {string} data.goals - 辅导目标
 * @param {string} data.description - 详细描述
 * @param {string} [data.contactPhone] - 联系电话
 * @returns {Promise<{demand: object}>}
 */
function publishDemand(data) {
  if (USE_MOCK) return mock.mockPublishDemand(data)
  return request('POST', '/demands', data)
}

/**
 * 老师申请接单
 * POST /api/demands/:id/apply
 * @param {string} demandId
 * @param {object} application - { message: string, proposedPrice?: number }
 * @returns {Promise<{success: boolean}>}
 */
function applyDemand(demandId, application) {
  if (USE_MOCK) return mock.mockApplyDemand(demandId, application)
  return request('POST', `/demands/${demandId}/apply`, application)
}

// ==================== Orders 订单 ====================

/**
 * 订单列表
 * GET /api/orders
 * @param {object} params
 * @param {string} [params.status] - active | completed | cancelled | all
 * @param {number} [params.page=1]
 * @param {number} [params.pageSize=10]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getOrders(params) {
  if (USE_MOCK) return mock.mockGetOrders(params)
  return request('GET', '/orders', params)
}

/**
 * 订单详情
 * GET /api/orders/:id
 * @param {string} id
 * @returns {Promise<object>}
 */
function getOrderDetail(id) {
  if (USE_MOCK) return mock.mockGetOrderDetail(id)
  return request('GET', `/orders/${id}`)
}

/**
 * 创建订单（联系老师）
 * POST /api/orders
 * @param {object} data
 * @param {string} data.teacherId
 * @param {string} data.subject
 * @param {string} data.grade
 * @param {string} data.schedule
 * @param {string} [data.message]
 * @returns {Promise<{order: object}>}
 */
function createOrder(data) {
  if (USE_MOCK) return mock.mockCreateOrder(data)
  return request('POST', '/orders', data)
}

/**
 * 取消订单
 * PUT /api/orders/:id/cancel
 * @param {string} orderId
 * @param {string} reason
 * @returns {Promise<{success: boolean}>}
 */
function cancelOrder(orderId, reason) {
  if (USE_MOCK) return mock.mockCancelOrder(orderId, reason)
  return request('PUT', `/orders/${orderId}/cancel`, { reason })
}

// ==================== Wallet 钱包 ====================

/**
 * 获取钱包信息
 * GET /api/wallet
 * @returns {Promise<{balance: number, totalIncome: number, totalExpense: number, pendingWithdraw: number}>}
 */
function getWallet() {
  if (USE_MOCK) return mock.mockGetWallet()
  return request('GET', '/wallet')
}

/**
 * 交易记录列表
 * GET /api/wallet/transactions
 * @param {object} params
 * @param {string} [params.type] - all | topup | payment | income | withdraw | refund
 * @param {number} [params.page=1]
 * @param {number} [params.pageSize=15]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getTransactions(params) {
  if (USE_MOCK) return mock.mockGetTransactions(params)
  return request('GET', '/wallet/transactions', params)
}

/**
 * 充值
 * POST /api/wallet/topup
 * @param {number} amount - 充值金额（元）
 * @returns {Promise<{orderId: string, paymentParams: object}>}
 * paymentParams 用于调用 wx.requestPayment
 */
function topUp(amount) {
  if (USE_MOCK) return mock.mockTopUp(amount)
  return request('POST', '/wallet/topup', { amount })
}

/**
 * 获取提现账户绑定状态
 * GET /api/wallet/withdraw-account
 * @returns {Promise<{bound: boolean, account?: {type: string, maskedAccount: string}}>}
 */
function getWithdrawAccount() {
  if (USE_MOCK) return mock.mockGetWithdrawAccount()
  return request('GET', '/wallet/withdraw-account')
}

/**
 * 绑定提现账户
 * POST /api/wallet/bind-account
 * @param {object} data
 * @param {string} data.type - 'wechat' | 'bank'
 * @param {string} data.accountName - 户名
 * @param {string} data.accountNumber - 账号
 * @param {string} [data.bankName] - 银行名（type=bank时必填）
 * @returns {Promise<{success: boolean}>}
 */
function bindWithdrawAccount(data) {
  if (USE_MOCK) return mock.mockBindWithdrawAccount(data)
  return request('POST', '/wallet/bind-account', data)
}

/**
 * 提交提现申请
 * POST /api/wallet/withdraw
 * @param {number} amount - 提现金额（元）
 * @returns {Promise<{withdrawalId: string, status: string}>}
 */
function withdraw(amount) {
  if (USE_MOCK) return mock.mockWithdraw(amount)
  return request('POST', '/wallet/withdraw', { amount })
}

/**
 * 提现记录
 * GET /api/wallet/withdrawals
 * @param {number} [page=1]
 * @param {number} [pageSize=10]
 * @returns {Promise<{list: Array, total: number, hasMore: boolean}>}
 */
function getWithdrawals(page, pageSize) {
  if (USE_MOCK) return mock.mockGetWithdrawals(page, pageSize)
  return request('GET', '/wallet/withdrawals', { page, pageSize })
}

// ==================== Messages 消息 ====================

/**
 * 会话列表
 * GET /api/messages/conversations
 * @param {number} [page=1]
 * @param {number} [pageSize=20]
 * @returns {Promise<{list: Array, unreadTotal: number, hasMore: boolean}>}
 */
function getConversations(page, pageSize) {
  if (USE_MOCK) return mock.mockGetConversations(page, pageSize)
  return request('GET', '/messages/conversations', { page, pageSize })
}

/**
 * 会话消息列表
 * GET /api/messages/conversations/:id
 * @param {string} conversationId
 * @param {number} [page=1]
 * @param {number} [pageSize=20]
 * @returns {Promise<{list: Array, hasMore: boolean}>}
 */
function getMessages(conversationId, page, pageSize) {
  if (USE_MOCK) return mock.mockGetMessages(conversationId, page, pageSize)
  return request('GET', `/messages/conversations/${conversationId}`, { page, pageSize })
}

/**
 * 发送消息
 * POST /api/messages
 * @param {object} data
 * @param {string} data.conversationId
 * @param {string} data.toUserId
 * @param {string} data.content
 * @param {string} [data.type='text'] - text | image
 * @returns {Promise<{message: object}>}
 */
function sendMessage(data) {
  if (USE_MOCK) return mock.mockSendMessage(data)
  return request('POST', '/messages', data)
}

// ==================== Reviews 评价 ====================

/**
 * 提交评价
 * POST /api/reviews
 * @param {object} data
 * @param {string} data.teacherId
 * @param {string} data.orderId
 * @param {number} data.rating - 1-5
 * @param {string} data.content
 * @param {Array<string>} [data.tags]
 * @returns {Promise<{review: object}>}
 */
function submitReview(data) {
  if (USE_MOCK) return mock.mockSubmitReview(data)
  return request('POST', '/reviews', data)
}

// ==================== Upload 上传 ====================

/**
 * 上传文件
 * POST /api/upload
 * @param {string} filePath - 本地临时文件路径
 * @returns {Promise<{url: string}>}
 */
function uploadFile(filePath) {
  if (USE_MOCK) {
    return Promise.resolve({ url: filePath })
  }
  return new Promise((resolve, reject) => {
    wx.uploadFile({
      url: 'https://api.example.com/v1/upload',
      filePath,
      name: 'file',
      header: {
        'Authorization': `Bearer ${getApp().globalData.token}`
      },
      success(res) {
        try {
          const data = JSON.parse(res.data)
          if (data.code === 0) resolve(data.data)
          else reject(data)
        } catch (e) {
          reject({ message: '上传失败' })
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

module.exports = {
  // Auth
  sendVerifyCode,
  login,
  setInitialRole,
  // User
  getProfile,
  updateProfile,
  // Teachers
  getTeachers,
  getTeacherDetail,
  getTeacherReviews,
  // Demands
  getDemands,
  getDemandDetail,
  publishDemand,
  applyDemand,
  // Orders
  getOrders,
  getOrderDetail,
  createOrder,
  cancelOrder,
  // Wallet
  getWallet,
  getTransactions,
  topUp,
  getWithdrawAccount,
  bindWithdrawAccount,
  withdraw,
  getWithdrawals,
  // Messages
  getConversations,
  getMessages,
  sendMessage,
  // Reviews
  submitReview,
  // Upload
  uploadFile
}
