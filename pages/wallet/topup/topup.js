const api = require('../../../utils/api')

Page({
  data: {
    amounts: [50, 100, 200, 500, 1000, 2000],
    selectedAmount: 0,
    customAmount: '',
    loading: false
  },

  onAmountTap(e) {
    this.setData({ selectedAmount: e.currentTarget.dataset.amount, customAmount: '' })
  },

  onCustomInput(e) {
    this.setData({ customAmount: e.detail.value, selectedAmount: 0 })
  },

  async onTopUp() {
    const amount = this.data.selectedAmount || parseFloat(this.data.customAmount)
    if (!amount || amount <= 0) return wx.showToast({ title: '请选择或输入金额', icon: 'none' })
    if (amount < 1) return wx.showToast({ title: '最低充值1元', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.topUp(amount)
      wx.showToast({ title: `充值¥${amount}成功`, icon: 'success' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (e) {
      wx.showToast({ title: '充值失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  }
})
