import { expect } from 'chai'
import { createPinia } from 'pinia'
import piniaPluginPersistedState from 'pinia-plugin-persistedstate'
import { createApp, nextTick } from 'vue'
import { useStateStore } from '@/store/state'

describe('store scoring persistence', () => {
  const key = '@brdgm/grand-austria-hotel-solo-helper.state'

  afterEach(() => localStorage.removeItem(key))

  it('restores scoring data, then clears it on reset', async () => {
    const pinia = createPinia().use(piniaPluginPersistedState)
    createApp({}).use(pinia)
    const state = useStateStore(pinia)
    const amount = {
      scoringTrackVP: [42, 19], staffCardsVP: [], occupiedRoomsLevel4: [], occupiedRoomsLevel3: [],
      occupiedRoomsLevel2: [], occupiedRoomsLevel1: [], money: [], dishesDrinks: [], remainingGuests: []
    }
    state.finalScoringAmount = amount
    await nextTick()

    const reloadedPinia = createPinia().use(piniaPluginPersistedState)
    createApp({}).use(reloadedPinia)
    const reloaded = useStateStore(reloadedPinia)
    expect(reloaded.finalScoringAmount).to.eql(amount)
    reloaded.resetGame()
    await nextTick()

    const resetPinia = createPinia().use(piniaPluginPersistedState)
    createApp({}).use(resetPinia)
    expect(useStateStore(resetPinia).finalScoringAmount).to.be.undefined
  })
})
