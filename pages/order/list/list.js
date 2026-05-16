const api = require('../../../utils/api')
const { ORDER_STATUS } = require('../../../utils/constants')

Page({
  data: {
    orders: [],
    loading: true,
    activeStatus: 'all',
    statusOptions: [{ value: 'all', label: '全部' }, { value: 'active', label: '进行中' }, { value: 'completed', label: '已完成' }, { value: 'cancelled', label: '已取消' }]
  },

  onShow() { this.loadOrders() },

  async loadOrders() {
    this.setData({ loading: true })
    try {
      const status = this.data.activeStatus === 'all' ? undefined : this.data.activeStatus
      const res = await api.getOrders({ status })
      this.setData({ orders: res.list, loading: false })
    } catch (e) { this.setData({ loading: false }) }
  },

  onStatusTap(e) {
    const status = e.currentTarget.dataset.status
    if (status === this.data.activeStatus) return
    this.setData({ activeStatus: status }, () => this.loadOrders())
  },

  onCancelOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '取消订单',
      content: '确定取消此订单？',
      success: async (res) => {
        if (res.confirm) {
          try {
            await api.cancelOrder(orderId, '用户取消')
            wx.showToast({ title: '已取消', icon: 'success' })
            this.loadOrders()
          } catch (e) { wx.showToast({ title: '取消失败', icon: 'none' }) }
        }
      }
    })
  }
})
