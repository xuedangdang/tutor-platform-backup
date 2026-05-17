const app = getApp()

Page({
  data: {
    isLoggedIn: false,
    role: '',
    profile: null,
    wallet: null,
    menus: []
  },

  onShow() {
    this.buildPageData()
  },

  buildPageData() {
    const g = app.globalData
    this.setData({
      isLoggedIn: g.isLoggedIn,
      role: g.role,
      profile: g.profile,
      wallet: g.wallet
    })
    this.buildMenus()
  },

  buildMenus() {
    const role = this.data.role
    const menus = [
      {
        title: '账户资产',
        items: [
          { icon: '💰', label: '我的余额', desc: this.data.wallet ? `¥${this.data.wallet.balance.toFixed(2)}` : '加载中', url: '/pages/wallet/index/index', iconBg: '2' }
        ]
      },
      {
        title: '订单中心',
        items: [
          { icon: '📋', label: '我的订单', desc: '查看全部订单', url: '/pages/order/list/list', iconBg: '3' }
        ]
      }
    ]

    if (role === 'teacher') {
      menus[0].items.push(
        { icon: '🏦', label: '提现', desc: '收益提现到微信', url: '/pages/wallet/withdraw/withdraw', iconBg: '3' },
        { icon: '📝', label: '提现记录', desc: '查看提现历史', url: '/pages/wallet/withdraw-history/withdraw-history', iconBg: '5' }
      )
      menus.push({
        title: '个人资料',
        items: [
          { icon: '👤', label: '编辑资料', desc: '科目、价格、简介', url: '/pages/profile/edit-teacher/edit-teacher', iconBg: '1' }
        ]
      })
    } else if (role === 'parent') {
      menus[0].items.push(
        { icon: '💳', label: '充值', desc: '账户余额充值', url: '/pages/wallet/topup/topup', iconBg: '4' }
      )
      menus.push({
        title: '个人资料',
        items: [
          { icon: '👤', label: '编辑资料', desc: '学生信息', url: '/pages/profile/edit-parent/edit-parent', iconBg: '1' }
        ]
      })
    }

    menus.push({
      title: '其他',
      items: [
        { icon: '⚙️', label: '设置', desc: '账号设置、关于', url: '/pages/profile/settings/settings', iconBg: '5' }
      ]
    })

    this.setData({ menus })
  },

  onTapLogin() {
    wx.navigateTo({ url: '/pages/auth/login/login' })
  },

  onMenuTap(e) {
    const url = e.currentTarget.dataset.url
    if (url) wx.navigateTo({ url })
  },

  onRefreshWallet() {
    app.refreshWallet().then(() => this.buildPageData())
  }
})
