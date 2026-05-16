const api = require('../../../utils/api')
const { SUBJECTS, GRADES, AREAS, PRICE_BRACKETS, DEMAND_SORT_OPTIONS } = require('../../../utils/constants')

Page({
  data: {
    demands: [],
    loading: false,
    page: 1,
    hasMore: true,
    loadMoreStatus: 'hidden',

    filters: [
      { key: 'subject', label: '科目', options: SUBJECTS },
      { key: 'grade', label: '年级', options: GRADES },
      { key: 'area', label: '地区', options: AREAS },
      { key: 'budget', label: '预算', options: PRICE_BRACKETS },
      { key: 'sort', label: '排序', options: DEMAND_SORT_OPTIONS }
    ],
    activeFilter: '',
    activeFilterOptions: [],
    selectedValues: {},
    filterState: {
      subject: '', grade: '', area: '', budgetMin: null, budgetMax: null, sort: 'latest'
    }
  },

  onLoad() { this.loadDemands(true) },
  onPullDownRefresh() { this.loadDemands(true).then(() => wx.stopPullDownRefresh()) },
  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) this.loadMore()
  },

  async loadDemands(reset) {
    if (this.data.loading) return
    this.setData({ loading: true, loadMoreStatus: 'hidden' })
    const page = reset ? 1 : this.data.page + 1
    try {
      const res = await api.getDemands({ ...this.data.filterState, page, pageSize: 10 })
      const demands = reset ? res.list : [...this.data.demands, ...res.list]
      this.setData({
        demands, page: res.page, hasMore: res.hasMore,
        loadMoreStatus: res.hasMore ? 'hidden' : 'nomore', loading: false
      })
    } catch (e) {
      this.setData({ loading: false, loadMoreStatus: page === 1 ? 'hidden' : 'error' })
      if (page === 1) this.setData({ demands: [] })
    }
  },

  async loadMore() {
    this.setData({ loadMoreStatus: 'loading' })
    try {
      const next = this.data.page + 1
      const res = await api.getDemands({ ...this.data.filterState, page: next, pageSize: 10 })
      this.setData({
        demands: [...this.data.demands, ...res.list], page: next,
        hasMore: res.hasMore, loadMoreStatus: res.hasMore ? 'hidden' : 'nomore'
      })
    } catch (e) { this.setData({ loadMoreStatus: 'error' }) }
  },

  onFilterOpen(e) {
    const key = e.detail.key
    const f = this.data.filters.find(function(f) { return f.key === key })
    this.setData({ activeFilter: key, activeFilterOptions: f ? f.options : [] })
  },
  onFilterClose() { this.setData({ activeFilter: '' }) },

  onFilterConfirm(e) {
    const key = this.data.activeFilter
    const value = e.detail.value
    const fs = { ...this.data.filterState }

    if (key === 'subject') fs.subject = value
    else if (key === 'grade') fs.grade = value
    else if (key === 'area') fs.area = value
    else if (key === 'sort') fs.sort = value
    else if (key === 'budget') {
      const b = PRICE_BRACKETS.find(x => x.value === value)
      fs.budgetMin = b ? b.min : null
      fs.budgetMax = b ? b.max : null
    }

    const sv = { ...this.data.selectedValues }
    if (value) sv[key] = value; else delete sv[key]
    this.setData({ filterState: fs, selectedValues: sv, activeFilter: '' })
    this.loadDemands(true)
  },

  onFilterReset() {
    this.setData({
      filterState: { subject: '', grade: '', area: '', budgetMin: null, budgetMax: null, sort: 'latest' },
      selectedValues: {}, activeFilter: ''
    })
    this.loadDemands(true)
  },

  onDemandTap(e) {
    wx.navigateTo({ url: `/pages/demand/detail/detail?id=${e.detail.demandId}` })
  },

  onPublish() {
    const app = getApp()
    if (!app.globalData.isLoggedIn) {
      wx.navigateTo({ url: '/pages/auth/login/login' })
      return
    }
    if (app.globalData.role !== 'parent') {
      wx.showToast({ title: '仅家长可发布需求', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/demand/publish/publish' })
  }
})
