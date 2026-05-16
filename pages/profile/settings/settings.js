const app = getApp()

Page({
  data: {
    role: '',
    name: ''
  },
  onShow() {
    this.setData({
      role: app.globalData.role || '',
      name: app.globalData.profile ? app.globalData.profile.name : ''
    })
  },
  onLogout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          app.clearSession()
          wx.reLaunch({ url: '/pages/auth/login/login' })
        }
      }
    })
  },
  onClearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定清除本地缓存？不会影响账号数据。',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '缓存已清除', icon: 'success' })
        }
      }
    })
  },
  onAbout() {
    wx.showModal({
      title: '关于家教平台',
      content: '版本 1.0.0\n\n连接好老师，成就好未来',
      showCancel: false
    })
  }
})
