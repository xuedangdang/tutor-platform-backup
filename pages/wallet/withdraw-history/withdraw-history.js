const api = require('../../../utils/api')
const { WITHDRAW_STATUS } = require('../../../utils/constants')

Page({
  data: { list: [], loading: true },
  onShow() { this.loadList() },
  async loadList() {
    try {
      const res = await api.getWithdrawals(1)
      this.setData({ list: res.list, loading: false })
    } catch (e) { this.setData({ loading: false }) }
  }
})
