const api = require('../../../utils/api')

Page({
  data: {
    wallet: null,
    transactions: [],
    loading: true,
    showBalance: true
  },

  onShow() {
    this.loadData()
  },

  async loadData() {
    this.setData({ loading: true })
    try {
      const [wallet, txRes] = await Promise.all([
        api.getWallet(),
        api.getTransactions({ pageSize: 5 })
      ])
      this.setData({ wallet, transactions: txRes.list, loading: false })
    } catch (e) {
      this.setData({ loading: false })
    }
  },

  toggleBalance() { this.setData({ showBalance: !this.data.showBalance }) },

  onTopUp() { wx.navigateTo({ url: '/pages/wallet/topup/topup' }) },

  onWithdraw() {
    const app = getApp()
    if (app.globalData.role !== 'teacher') {
      wx.showToast({ title: '仅老师可提现', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/wallet/withdraw/withdraw' })
  },

  onAllTransactions() { wx.navigateTo({ url: '/pages/wallet/transactions/transactions' }) }
})
