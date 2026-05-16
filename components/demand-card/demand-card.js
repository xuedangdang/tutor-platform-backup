Component({
  properties: { demand: { type: Object, value: {} } },
  methods: { onTap() { this.triggerEvent('tap', { demandId: this.properties.demand.id }) } }
})
