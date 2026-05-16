const api = require('../../../utils/api')
const { SUBJECTS, GRADES, PRICE_BRACKETS, RATING_OPTIONS, TEACHER_SORT_OPTIONS } = require('../../../utils/constants')

Page({
  data: {
    teachers: [],
    loading: false,
    page: 1,
    hasMore: true,
    loadMoreStatus: 'hidden',

    // Filters
    filters: [
      { key: 'subject', label: '科目', options: SUBJECTS },
      { key: 'grade', label: '年级', options: GRADES },
      { key: 'price', label: '价格', options: PRICE_BRACKETS },
      { key: 'rating', label: '评分', options: RATING_OPTIONS },
      { key: 'sort', label: '排序', options: TEACHER_SORT_OPTIONS }
    ],
    activeFilter: '',
    activeFilterOptions: [],
    selectedValues: {},
    filterState: {
      subject: '', grade: '', priceMin: null, priceMax: null, ratingMin: 0, sort: 'default'
    }
  },

  onLoad() {
    this.loadTeachers(true)
  },

  onPullDownRefresh() {
    this.loadTeachers(true).then(() => wx.stopPullDownRefresh())
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadMore()
    }
  },

  async loadTeachers(reset) {
    if (this.data.loading) return
    this.setData({ loading: true, loadMoreStatus: 'hidden' })
    const page = reset ? 1 : this.data.page + 1

    try {
      const res = await api.getTeachers({
        ...this.data.filterState,
        page,
        pageSize: 10
      })
      const teachers = reset ? res.list : [...this.data.teachers, ...res.list]
      this.setData({
        teachers,
        page: res.page,
        hasMore: res.hasMore,
        loadMoreStatus: res.hasMore ? 'hidden' : 'nomore',
        loading: false
      })
    } catch (e) {
      this.setData({ loading: false, loadMoreStatus: page === 1 ? 'hidden' : 'error' })
      if (page === 1) this.setData({ teachers: [] })
    }
  },

  async loadMore() {
    this.setData({ loadMoreStatus: 'loading' })
    try {
      const nextPage = this.data.page + 1
      const res = await api.getTeachers({
        ...this.data.filterState,
        page: nextPage,
        pageSize: 10
      })
      this.setData({
        teachers: [...this.data.teachers, ...res.list],
        page: nextPage,
        hasMore: res.hasMore,
        loadMoreStatus: res.hasMore ? 'hidden' : 'nomore'
      })
    } catch (e) {
      this.setData({ loadMoreStatus: 'error' })
    }
  },

  onFilterOpen(e) {
    const key = e.detail.key
    const f = this.data.filters.find(function(f) { return f.key === key })
    this.setData({ activeFilter: key, activeFilterOptions: f ? f.options : [] })
  },

  onFilterClose() {
    this.setData({ activeFilter: '' })
  },

  onFilterConfirm(e) {
    const activeFilter = this.data.activeFilter
    const value = e.detail.value
    const newFilterState = { ...this.data.filterState }

    if (activeFilter === 'subject') newFilterState.subject = value
    else if (activeFilter === 'grade') newFilterState.grade = value
    else if (activeFilter === 'rating') newFilterState.ratingMin = value
    else if (activeFilter === 'sort') newFilterState.sort = value
    else if (activeFilter === 'price') {
      const bracket = PRICE_BRACKETS.find(b => b.value === value)
      newFilterState.priceMin = bracket ? bracket.min : null
      newFilterState.priceMax = bracket ? bracket.max : null
    }

    const selectedValues = { ...this.data.selectedValues }
    if (value) selectedValues[activeFilter] = value
    else delete selectedValues[activeFilter]

    this.setData({ filterState: newFilterState, selectedValues, activeFilter: '' })
    this.loadTeachers(true)
  },

  onFilterReset() {
    this.setData({
      filterState: { subject: '', grade: '', priceMin: null, priceMax: null, ratingMin: 0, sort: 'default' },
      selectedValues: {},
      activeFilter: ''
    })
    this.loadTeachers(true)
  },

  onTeacherTap(e) {
    wx.navigateTo({ url: `/pages/teacher/detail/detail?id=${e.detail.teacherId}` })
  }
})
