const api = require('../../../utils/api')
const { maskPhone } = require('../../../utils/util')

Page({
  data: {
    demand: null,
    loading: true,
    isOwner: false,
    showPhone: false
  },

  onLoad(options) {
    if (options.id) this.loadDetail(options.id)
  },

  async loadDetail(id) {
    this.setData({ loading: true })
    try {
      const demand = await api.getDemandDetail(id)
      const app = getApp()
      const isOwner = app.globalData.isLoggedIn && app.globalData.userId === demand.publisherId
      this.setData({ demand, isOwner, loading: false })
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' })
      this.setData({ loading: false })
    }
  },

  togglePhone() {
    this.setData({ showPhone: !this.data.showPhone })
  },

  onApply() {
    const app = getApp()
    if (!app.globalData.isLoggedIn) {
      wx.navigateTo({ url: '/pages/auth/login/login' })
      return
    }
    if (app.globalData.role !== 'teacher') {
      wx.showToast({ title: '仅老师可申请接单', icon: 'none' })
      return
    }

    wx.showModal({
      title: '申请接单',
      content: '确认申请此家教需求？家长将看到您的资料。',
      editable: true,
      placeholderText: '写一段自我介绍给家长...',
      success: async (res) => {
        if (res.confirm) {
          try {
            await api.applyDemand(this.data.demand.id, {
              message: res.content || '您好，我对这个家教需求很感兴趣'
            })
            wx.showToast({ title: '申请成功', icon: 'success' })
          } catch (e) {
            wx.showToast({ title: '申请失败', icon: 'none' })
          }
        }
      }
    })
  }
})
