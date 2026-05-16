Component({
  properties: { length: { type: Number, value: 6 }, value: { type: String, value: '' }, disabled: { type: Boolean, value: false } },
  data: { codeArray: [], focused: false, activeIndex: 0 },
  lifetimes: { attached() { this.resetCode() } },
  observers: {
    'value'(val) { if (!val) this.resetCode() },
    'codeArray'(arr) {
      var idx = 0
      for (var i = 0; i < arr.length; i++) {
        if (arr[i]) idx = i + 1
        else break
      }
      this.setData({ activeIndex: idx })
    }
  },
  methods: {
    resetCode() { this.setData({ codeArray: new Array(this.properties.length).fill(''), activeIndex: 0 }) },
    onFocus() { this.setData({ focused: true }) },
    onBlur() { this.setData({ focused: false }) },
    onInput(e) {
      var val = e.detail.value.replace(/\D/g, '').slice(0, this.properties.length)
      var arr = val.split('').concat(new Array(this.properties.length - val.length).fill(''))
      this.setData({ codeArray: arr })
      this.triggerEvent('change', { value: val })
      if (val.length === this.properties.length) {
        this.triggerEvent('complete', { code: val })
      }
    }
  }
})
