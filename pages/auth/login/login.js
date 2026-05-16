const api = require('../../../utils/api')
const { validatePhone, validateCode, validateName } = require('../../../utils/validator')

Page({
  data: {
    step: 'phone', // 'phone' | 'code' | 'role' | 'profile'
    phone: '',
    code: '',
    countdown: 0,
    role: '',
    name: '',
    loading: false
  },

  onPhoneInput(e) { this.setData({ phone: e.detail.value }) },

  async onSendCode() {
    const phone = this.data.phone
    const err = validatePhone(phone)
    if (err) return wx.showToast({ title: err, icon: 'none' })

    this.setData({ loading: true })
    try {
      await api.sendVerifyCode(phone)
      wx.showToast({ title: '验证码已发送', icon: 'success' })
      this.setData({ step: 'code' })
      this.startCountdown()
    } catch (e) {
      wx.showToast({ title: '发送失败，请重试', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  startCountdown() {
    this.setData({ countdown: 60 })
    const timer = setInterval(() => {
      const countdown = this.data.countdown - 1
      this.setData({ countdown })
      if (countdown <= 0) clearInterval(timer)
    }, 1000)
  },

  onCodeComplete(e) {
    this.setData({ code: e.detail.code })
    this.doLogin()
  },

  async doLogin() {
    if (this.data.loading) return
    this.setData({ loading: true })
    try {
      const res = await api.login(this.data.phone, this.data.code)
      if (res.isNewUser) {
        this.setData({ step: 'role' })
      } else {
        this.onLoginSuccess(res.token, res.profile)
      }
    } catch (e) {
      wx.showToast({ title: '验证码错误或已过期', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  onSelectRole(e) {
    this.setData({ role: e.currentTarget.dataset.role, step: 'profile' })
  },

  onNameInput(e) { this.setData({ name: e.detail.value }) },

  async onSubmitProfile() {
    const err = validateName(this.data.name)
    if (err) return wx.showToast({ title: err, icon: 'none' })
    if (!this.data.role) return wx.showToast({ title: '请选择角色', icon: 'none' })

    this.setData({ loading: true })
    try {
      const res = await api.setInitialRole(this.data.role, { name: this.data.name })
      const tokenRes = await api.login(this.data.phone, this.data.code)
      this.onLoginSuccess(tokenRes.token, res.profile)
    } catch (e) {
      wx.showToast({ title: '设置失败，请重试', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  onLoginSuccess(token, profile) {
    const app = getApp()
    app.setSession(token, profile)
    wx.showToast({ title: '登录成功', icon: 'success', duration: 1000 })
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/teacher/list/list' })
    }, 1000)
  }
})
