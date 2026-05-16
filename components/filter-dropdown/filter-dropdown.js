Component({
  properties: {
    visible: { type: Boolean, value: false },
    options: { type: Array, value: [] },
    selectedValue: null,
    labelKey: { type: String, value: 'label' },
    valueKey: { type: String, value: 'value' }
  },
  methods: {
    onSelect(e) {
      const value = e.currentTarget.dataset.value
      this.triggerEvent('confirm', { value })
    },
    onCancel() { this.triggerEvent('cancel') }
  }
})
