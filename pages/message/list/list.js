const api = require('../../../utils/api')

Page({
  data: {
    conversations: [],
    loading: true,
    hasMore: true,
    loadMoreStatus: 'hidden'
  },

  onShow() {
    this.loadConversations(true)
  },

  async loadConversations(reset) {
    try {
      const res = await api.getConversations(1)
      this.setData({
        conversations: res.list,
        loadMoreStatus: res.hasMore ? 'hidden' : 'nomore',
        hasMore: res.hasMore,
        loading: false
      })
      // Update tab bar badge
      if (res.unreadTotal > 0) {
        wx.setTabBarBadge({ index: 2, text: res.unreadTotal > 99 ? '99+' : String(res.unreadTotal) })
      } else {
        wx.removeTabBarBadge({ index: 2 })
      }
    } catch (e) {
      this.setData({ loading: false })
    }
  },

  onChatTap(e) {
    const conv = e.currentTarget.dataset.conversation
    wx.navigateTo({ url: `/pages/message/chat/chat?id=${conv.id}&name=${conv.otherUserName}` })
  }
})
