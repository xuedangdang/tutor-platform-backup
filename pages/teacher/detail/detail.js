const api = require('../../../utils/api')
const { formatPrice } = require('../../../utils/util')

Page({
  data: {
    teacher: null,
    loading: true,
    minPrice: 0
  },

  onLoad(options) {
    if (options.id) {
      this.loadDetail(options.id)
    }
  },

  async loadDetail(id) {
    this.setData({ loading: true })
    try {
      const teacher = await api.getTeacherDetail(id)
      const prices = teacher.teacherProfile.subjects.map(s => s.price)
      this.setData({
        teacher,
        minPrice: Math.min(...prices),
        loading: false
      })
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' })
      this.setData({ loading: false })
    }
  },

  onContact() {
    const app = getApp()
    if (!app.globalData.isLoggedIn) {
      wx.navigateTo({ url: '/pages/auth/login/login' })
      return
    }
    if (app.globalData.role !== 'parent') {
      wx.showToast({ title: '仅家长可联系老师', icon: 'none' })
      return
    }

    const teacher = this.data.teacher
    wx.showModal({
      title: '确认下单',
      content: `预约${teacher.name}老师的课程\n起价 ${formatPrice(this.data.minPrice)}/小时`,
      success: async (res) => {
        if (res.confirm) {
          try {
            const subject = teacher.teacherProfile.subjects[0]
            const result = await api.createOrder({
              teacherId: teacher.id,
              subject: subject.subject,
              grade: subject.grade,
              schedule: '待协商',
              message: '您好，看到您的资料觉得非常合适，希望预约课程'
            })
            wx.showToast({ title: '下单成功', icon: 'success' })
            setTimeout(() => {
              wx.navigateTo({ url: `/pages/order/list/list` })
            }, 1500)
          } catch (e) {
            wx.showToast({ title: '下单失败', icon: 'none' })
          }
        }
      }
    })
  }
})
