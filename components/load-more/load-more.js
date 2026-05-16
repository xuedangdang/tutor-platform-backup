Component({
  properties: { status: { type: String, value: 'loading' }, loadingText: { type: String, value: '加载中...' }, nomoreText: { type: String, value: '-- 没有更多了 --' }, errorText: { type: String, value: '加载失败，点击重试' } },
  methods: { onRetry() { this.triggerEvent('retry') } }
})
