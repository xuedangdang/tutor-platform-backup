const api = require('../../../utils/api')
const { validateAmount } = require('../../../utils/validator')

Page({
  data: {
    balance: 0,
    amount: '',
    accountBound: false,
    account: null,
    loading: false,

    // Bind form
    bindType: 'wechat',
    accountName: '',
    accountNumber: '',
    bankName: ''
  },

  onShow() { this.loadAccount() },

  async loadAccount() {
    try {
      const [wallet, acc] = await Promise.all([api.getWallet(), api.getWithdrawAccount()])
      this.setData({
        balance: wallet.balance,
        accountBound: acc.bound,
        account: acc.account || null
      })
    } catch (e) {}
  },

  onAmountInput(e) { this.setData({ amount: e.detail.value }) },
  onAccountNameInput(e) { this.setData({ accountName: e.detail.value }) },
  onAccountNumberInput(e) { this.setData({ accountNumber: e.detail.value }) },
  onBankNameInput(e) { this.setData({ bankName: e.detail.value }) },

  onTypeChange(e) { this.setData({ bindType: e.currentTarget.dataset.type }) },

  async onBindAccount() {
    const { bindType, accountName, accountNumber, bankName } = this.data
    if (!accountName.trim()) return wx.showToast({ title: '请输入户名', icon: 'none' })
    if (!accountNumber.trim()) return wx.showToast({ title: '请输入账号', icon: 'none' })
    if (bindType === 'bank' && !bankName.trim()) return wx.showToast({ title: '请输入开户行', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.bindWithdrawAccount({ type: bindType, accountName, accountNumber, bankName })
      wx.showToast({ title: '绑定成功', icon: 'success' })
      this.loadAccount()
    } catch (e) {
      wx.showToast({ title: '绑定失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  async onWithdraw() {
    const amount = parseFloat(this.data.amount)
    const err = validateAmount(amount, this.data.balance)
    if (err) return wx.showToast({ title: err, icon: 'none' })
    if (amount > this.data.balance) return wx.showToast({ title: '余额不足', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.withdraw(amount)
      wx.showToast({ title: '提现申请已提交', icon: 'success' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (e) {
      wx.showToast({ title: '提现失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  }
})
