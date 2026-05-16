Component({
  properties: { type: { type: String, value: 'contact' }, label: { type: String, value: '' }, disabled: { type: Boolean, value: false }, loading: { type: Boolean, value: false }, price: { type: String, value: '' }, extraText: { type: String, value: '' } },
  methods: {
    onAction() {
      if (this.properties.disabled || this.properties.loading) return
      this.triggerEvent('action')
    }
  }
})
