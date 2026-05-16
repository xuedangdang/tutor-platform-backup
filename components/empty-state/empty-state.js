Component({
  properties: { icon: { type: String, value: 'empty-default' }, title: { type: String, value: '暂无数据' }, description: { type: String, value: '' }, showButton: { type: Boolean, value: false }, buttonText: { type: String, value: '去看看' } },
  methods: { onAction() { this.triggerEvent('action') } }
})
