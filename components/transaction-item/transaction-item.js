Component({
  properties: { transaction: { type: Object, value: {} } },
  data: {
    typeMap: { topup: '充值', payment: '课时支付', income: '课时收入', withdraw: '提现', refund: '退款' },
    iconMap: { topup: '💰', payment: '📚', income: '💵', withdraw: '🏦', refund: '↩️' },
    statusMap: { success: '已完成', pending: '处理中', failed: '失败' },
    statusColorMap: { success: '#34C759', pending: '#FF9500', failed: '#FF3B30' }
  },
  methods: {
    onTap() { this.triggerEvent('tap', { transactionId: this.properties.transaction.id }) }
  }
})
