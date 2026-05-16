Component({
  properties: {
    filters: { type: Array, value: [] },
    activeKey: { type: String, value: '' },
    selectedValues: { type: Object, value: {} }
  },
  methods: {
    onToggle(e) {
      const key = e.currentTarget.dataset.key
      if (this.properties.activeKey === key) {
        this.triggerEvent('filterclose', {})
      } else {
        this.triggerEvent('filteropen', { key })
      }
    },
    onReset() { this.triggerEvent('reset') }
  }
})
