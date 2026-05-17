const api = require('./utils/api')

App({
  globalData: {
    // Session
    token: null,
    userId: null,
    isLoggedIn: false,
    role: null,

    // User profile (cached)
    profile: null,

    // Wallet snapshot
    wallet: null,

    // Unread message count
    unreadMessages: 0,

    // System
    systemInfo: null,
    launchOptions: null
  },

  onLaunch(options) {
    this.globalData.systemInfo = { ...wx.getDeviceInfo(), ...wx.getWindowInfo() }
    this.globalData.launchOptions = options

    // Try restore session from storage
    const token = wx.getStorageSync('token')
    const profile = wx.getStorageSync('profile')
    const wallet = wx.getStorageSync('wallet')

    if (token && profile) {
      this.globalData.token = token
      this.globalData.isLoggedIn = true
      this.globalData.role = profile.role
      this.globalData.userId = profile.id
      this.globalData.profile = profile
      if (wallet) this.globalData.wallet = wallet

      // Validate token freshness in background
      this.refreshProfile().catch(() => {})
      this.refreshWallet().catch(() => {})
    }
  },

  setSession(token, profile) {
    this.globalData.token = token
    this.globalData.userId = profile.id
    this.globalData.isLoggedIn = true
    this.globalData.role = profile.role
    this.globalData.profile = profile
    wx.setStorageSync('token', token)
    wx.setStorageSync('profile', profile)
  },

  clearSession() {
    this.globalData.token = null
    this.globalData.userId = null
    this.globalData.isLoggedIn = false
    this.globalData.role = null
    this.globalData.profile = null
    this.globalData.wallet = null
    this.globalData.unreadMessages = 0
    wx.removeStorageSync('token')
    wx.removeStorageSync('profile')
    wx.removeStorageSync('wallet')
  },

  async refreshProfile() {
    try {
      const profile = await api.getProfile()
      this.globalData.profile = profile
      this.globalData.role = profile.role
      wx.setStorageSync('profile', profile)
    } catch (err) {
      if (err && err.code === 401) {
        this.clearSession()
      }
      throw err
    }
  },

  async refreshWallet() {
    try {
      const wallet = await api.getWallet()
      this.globalData.wallet = wallet
      wx.setStorageSync('wallet', wallet)
    } catch (err) {
      throw err
    }
  }
})
