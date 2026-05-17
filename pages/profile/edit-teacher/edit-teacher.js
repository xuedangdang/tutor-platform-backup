const api = require('../../../utils/api')
const { SUBJECTS, GRADES, EDUCATION_OPTIONS } = require('../../../utils/constants')

Page({
  data: {
    form: { name: '', bio: '', education: '', university: '', experience: '', certifications: '' },
    subjects: [],
    loading: false
  },

  onShow() {
    const profile = getApp().globalData.profile
    if (profile) {
      const tp = profile.teacherProfile || {}
      this.setData({
        form: {
          name: profile.name || '',
          bio: tp.bio || '',
          education: tp.education || '',
          university: tp.university || '',
          experience: tp.experience || '',
          certifications: (tp.certifications || []).join('、')
        },
        subjects: tp.subjects || [{ subject: '', grade: '', price: '' }]
      })
    }
  },

  onFieldChange(e) {
    const { field } = e.currentTarget.dataset
    this.setData({ ['form.' + field]: e.detail.value })
  },

  onEducationChange(e) {
    const list = ['大专', '本科', '硕士', '博士', '其他']
    this.setData({ 'form.education': list[e.detail.value] })
  },

  addSubject() {
    this.setData({ subjects: [...this.data.subjects, { subject: '', grade: '', price: '' }] })
  },

  removeSubject(e) {
    const idx = e.currentTarget.dataset.index
    if (this.data.subjects.length <= 1) return
    const subjects = this.data.subjects.filter((_, i) => i !== idx)
    this.setData({ subjects })
  },

  onSubjectChange(e) {
    const { index, field } = e.currentTarget.dataset
    const subjects = [...this.data.subjects]
    subjects[index][field] = e.detail.value
    this.setData({ subjects })
  },

  async onSave() {
    const f = this.data.form
    if (!f.name.trim()) return wx.showToast({ title: '请输入姓名', icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.updateProfile({
        name: f.name,
        teacherProfile: {
          ...f,
          subjects: this.data.subjects.filter(s => s.subject),
          certifications: f.certifications ? f.certifications.split(/[、,，]/).filter(Boolean) : []
        }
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
