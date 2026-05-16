const api = require('../../../utils/api')

Page({
  data: {
    conversationId: '',
    otherName: '',
    messages: [],
    inputText: '',
    sending: false,
    userId: ''
  },

  onLoad(options) {
    const app = getApp()
    this.setData({
      conversationId: options.id || '',
      otherName: options.name || '聊天',
      userId: app.globalData.userId || ''
    })
    wx.setNavigationBarTitle({ title: options.name || '聊天' })
    this.loadMessages()
  },

  async loadMessages() {
    if (!this.data.conversationId) return
    try {
      const res = await api.getMessages(this.data.conversationId, 1)
      this.setData({ messages: res.list })
      this.scrollToBottom()
    } catch (e) {}
  },

  onInput(e) { this.setData({ inputText: e.detail.value }) },

  async onSend() {
    const text = this.data.inputText.trim()
    if (!text) return
    if (this.data.sending) return

    this.setData({ sending: true })
    try {
      await api.sendMessage({
        conversationId: this.data.conversationId,
        toUserId: 'other',
        content: text
      })
      // Add to local list
      this.setData({
        messages: [...this.data.messages, { id: Date.now() + '', senderId: this.data.userId, content: text, type: 'text', createdAt: new Date().toISOString() }],
        inputText: ''
      })
      this.scrollToBottom()
    } catch (e) {
      wx.showToast({ title: '发送失败', icon: 'none' })
    } finally {
      this.setData({ sending: false })
    }
  },

  scrollToBottom() {
    setTimeout(() => {
      wx.pageScrollTo({ scrollTop: 99999, duration: 200 })
    }, 100)
  }
})
