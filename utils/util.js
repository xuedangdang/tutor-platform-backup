/**
 * Format timestamp to readable string
 */
function formatTime(timestamp, format) {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')

  const now = new Date()
  const diff = now - date

  if (format === 'full') {
    return `${year}-${month}-${day} ${hour}:${minute}`
  }
  if (format === 'date') {
    return `${year}-${month}-${day}`
  }
  if (format === 'time') {
    return `${hour}:${minute}`
  }

  // Smart relative format
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`
  return `${month}-${day} ${hour}:${minute}`
}

/**
 * Format price to display string
 */
function formatPrice(amount) {
  if (amount == null || amount === '') return ''
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return ''
  return '¥' + num.toFixed(num % 1 === 0 ? 0 : 2)
}

/**
 * Format phone with mask: 138****1234
 */
function maskPhone(phone) {
  if (!phone || phone.length !== 11) return phone
  return phone.slice(0, 3) + '****' + phone.slice(7)
}

/**
 * Guard: redirect to login if not authenticated
 * @returns {boolean} true if authenticated
 */
function requireAuth() {
  const app = getApp()
  if (!app.globalData.isLoggedIn) {
    wx.showToast({ title: '请先登录', icon: 'none', duration: 1500 })
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/auth/login/login' })
    }, 1500)
    return false
  }
  return true
}

/**
 * Guard: require specific role
 * @param {string} role - 'teacher' | 'parent'
 * @returns {boolean}
 */
function requireRole(role) {
  if (!requireAuth()) return false
  const app = getApp()
  if (app.globalData.role !== role) {
    const msg = role === 'teacher' ? '仅老师可操作' : '仅家长可操作'
    wx.showToast({ title: msg, icon: 'none' })
    return false
  }
  return true
}

/**
 * Debounce
 */
function debounce(fn, delay) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * Show toast helper
 */
function showToast(title, icon = 'none') {
  wx.showToast({ title, icon, duration: 2000 })
}

/**
 * Show loading helper
 */
function showLoading(title = '加载中...') {
  wx.showLoading({ title, mask: true })
}

function hideLoading() {
  wx.hideLoading()
}

module.exports = {
  formatTime,
  formatPrice,
  maskPhone,
  requireAuth,
  requireRole,
  debounce,
  showToast,
  showLoading,
  hideLoading
}
