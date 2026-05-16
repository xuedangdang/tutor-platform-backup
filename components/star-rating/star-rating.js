Component({
  properties: {
    rating: { type: Number, value: 0 },
    size: { type: Number, value: 16 },
    readonly: { type: Boolean, value: true },
    count: { type: Number, value: 5 },
    showScore: { type: Boolean, value: false },
    activeColor: { type: String, value: '#FF9500' }
  },
  data: { stars: [] },
  lifetimes: { attached() { this.buildStars() } },
  observers: { 'rating'() { this.buildStars() } },
  methods: {
    buildStars() {
      const rating = this.properties.rating
      const stars = []
      for (let i = 1; i <= this.properties.count; i++) {
        if (rating >= i) stars.push('full')
        else if (rating >= i - 0.5) stars.push('half')
        else stars.push('empty')
      }
      this.setData({ stars })
    },
    onTap(e) {
      if (this.properties.readonly) return
      const idx = e.currentTarget.dataset.index
      this.triggerEvent('change', { rating: idx + 1 })
    }
  }
})
