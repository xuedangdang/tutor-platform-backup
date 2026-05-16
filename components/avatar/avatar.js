Component({
  properties: {
    src: { type: String, value: '' },
    name: { type: String, value: '' },
    size: { type: String, value: 'md' },
    badge: { type: String, value: '' }
  },
  data: {
    sizeMap: { sm: 60, md: 80, lg: 100, xl: 140 },
    fontSizeMap: { sm: 24, md: 32, lg: 40, xl: 56 },
    showFallback: false
  },
  observers: {
    'src'(val) { this.setData({ showFallback: !val }) }
  },
  methods: {
    onError() { this.setData({ showFallback: true }) },
    getInitial() {
      const name = this.properties.name || ''
      return name.charAt(0) || '?'
    }
  }
})
