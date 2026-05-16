Component({
  properties: { teacher: { type: Object, value: {} }, showRate: { type: Boolean, value: true } },
  methods: {
    onTap() { this.triggerEvent('tap', { teacherId: this.properties.teacher.id }) },
    onContact() { this.triggerEvent('contact', { teacherId: this.properties.teacher.id }) }
  }
})
