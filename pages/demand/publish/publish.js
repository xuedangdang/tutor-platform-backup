const api = require('../../../utils/api')
const { SUBJECTS, GRADES, AREAS } = require('../../../utils/constants')
const { validateRequired } = require('../../../utils/validator')

Page({
  data: {
    subjects: SUBJECTS.filter(s => s.value),
    grades: GRADES.filter(g => g.value),
    areas: AREAS.filter(a => a.value),
    form: { subject: '', grade: '', location: '', budgetMin: '', budgetMax: '', schedule: '', goals: '', description: '' },
    loading: false
  },

  onFieldChange(e) {
    const { field } = e.currentTarget.dataset
    const form = { ...this.data.form, [field]: e.detail.value }
    this.setData({ form })
  },

  onPickerChange(e) {
    const field = e.currentTarget.dataset.field
    const index = e.detail.value
    const list = field === 'subject' ? this.data.subjects : field === 'grade' ? this.data.grades : this.data.areas
    const form = { ...this.data.form, [field]: list[index].value }
    this.setData({ form })
  },

  async onSubmit() {
    const f = this.data.form
    if (!f.subject) return wx.showToast({ title: '请选择科目', icon: 'none' })
    if (!f.grade) return wx.showToast({ title: '请选择年级', icon: 'none' })
    if (!f.location) return wx.showToast({ title: '请选择地区', icon: 'none' })
    if (!f.budgetMin || !f.budgetMax) return wx.showToast({ title: '请输入预算', icon: 'none' })
    if (!f.schedule) return wx.showToast({ title: '请输入上课时间', icon: 'none' })
    if (!f.description) return wx.showToast({ title: '请输入需求描述', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.publishDemand({
        ...f,
        budgetMin: parseFloat(f.budgetMin),
        budgetMax: parseFloat(f.budgetMax),
        contactPhone: getApp().globalData.profile.phone || ''
      })
      wx.showToast({ title: '发布成功', icon: 'success' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (e) {
      wx.showToast({ title: '发布失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  }
})
