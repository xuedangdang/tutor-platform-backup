const api = require('../../../utils/api')
const { GRADES } = require('../../../utils/constants')

Page({
  data: {
    form: { name: '', childName: '', childGrade: '', childSchool: '', address: '' },
    grades: GRADES.filter(g => g.value),
    loading: false
  },

  onShow() {
    const profile = getApp().globalData.profile
    if (profile) {
      const pp = profile.parentProfile || {}
      this.setData({
        form: {
          name: profile.name || '',
          childName: pp.childName || '',
          childGrade: pp.childGrade || '',
          childSchool: pp.childSchool || '',
          address: pp.address || ''
        }
      })
    }
  },

  onFieldChange(e) {
    const { field } = e.currentTarget.dataset
    this.setData({ ['form.' + field]: e.detail.value })
  },

  onGradeChange(e) {
    const idx = e.detail.value
    this.setData({ 'form.childGrade': this.data.grades[idx].value })
  },

  async onSave() {
    if (!this.data.form.name.trim()) return wx.showToast({ title: '请输入姓名', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.updateProfile({
        name: this.data.form.name,
        parentProfile: this.data.form
      })
      await getApp().refreshProfile()
      wx.showToast({ title: '保存成功', icon: 'success' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (e) {
      wx.showToast({ title: '保存失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  }
})
