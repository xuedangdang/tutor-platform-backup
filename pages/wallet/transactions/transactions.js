const api = require('../../../utils/api')
const { TRANSACTION_TYPES } = require('../../../utils/constants')

Page({
  data: {
    list: [],
    loading: true,
    hasMore: true,
    loadMoreStatus: 'hidden',
    page: 1,
    activeType: 'all',
    typeOptions: TRANSACTION_TYPES
  },

  onLoad() { this.loadList(true) },
  onReachBottom() { if (this.data.hasMore && !this.data.loading) this.loadMore() },

  async loadList(reset) {
    this.setData({ loading: true })
    const page = reset ? 1 : this.data.page + 1
    try {
      const res = await api.getTransactions({ type: this.data.activeType, page, pageSize: 15 })
      const list = reset ? res.list : [...this.data.list, ...res.list]
      this.setData({ list, page: res.page, hasMore: res.hasMore, loadMoreStatus: res.hasMore ? 'hidden' : 'nomore', loading: false })
    } catch (e) {
      this.setData({ loading: false, loadMoreStatus: page === 1 ? 'hidden' : 'error' })
    }
  },

  async loadMore() {
    this.setData({ loadMoreStatus: 'loading' })
    try {
      const next = this.data.page + 1
      const res = await api.getTransactions({ type: this.data.activeType, page: next, pageSize: 15 })
      this.setData({
        list: [...this.data.list, ...res.list], page: next,
        hasMore: res.hasMore, loadMoreStatus: res.hasMore ? 'hidden' : 'nomore'
      })
    } catch (e) { this.setData({ loadMoreStatus: 'error' }) }
  },

  onTypeTap(e) {
    const type = e.currentTarget.dataset.type
    if (type === this.data.activeType) return
    this.setData({ activeType: type })
    this.loadList(true)
  }
})
