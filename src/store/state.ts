import { defineStore } from 'pinia'
import { name } from '@/../package.json'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import Expansion from '@/services/enum/Expansion'
import toggleArrayItem from '@brdgm/brdgm-commons/src/util/array/toggleArrayItem'
import BotUniqueHotel from '@/services/enum/BotUniqueHotel'

export const useStateStore = defineStore(`${name}.state`, {
  state: () => {
    return {
      language: 'en',
      baseFontSize: 1,
      setup: {
        difficultyLevel: DifficultyLevel.EASY,
        expansions: []
      },
      rounds: [],
      finalScoringAmount: undefined
    } as State
  },
  actions: {
    resetGame() {
      this.rounds = []
      this.setup.initialCardDeck = undefined
      this.setup.botUniqueHotel = undefined
      this.finalScoringAmount = undefined
    },
    setupToggleExpansion(expansion: Expansion) : void {
      toggleArrayItem(this.setup.expansions, expansion)
    },
    storeTurn(turn : Turn) {
      let round = this.rounds.find(item => item.round === turn.round)
      if (!round) {
        round = { round: turn.round, turns: [] }
        this.rounds.push(round)
      }
      round.turns = round.turns.filter(item => item.turn < turn.turn)
      round.turns.push(turn)
    }
  },
  persist: true
})

export interface State {
  language: string
  baseFontSize: number
  setup: Setup
  rounds: Round[]
  finalScoringAmount?: FinalScoringAmount
}
export interface Setup {
  difficultyLevel: DifficultyLevel
  expansions: Expansion[]
  botUniqueHotel?: BotUniqueHotel
  initialCardDeck?: CardDeckPersistence
  debugMode?: boolean
}
export interface Round {
  round: number
  turns: Turn[]
}
export interface Turn {
  round: number
  turn: number
  cardDeck: CardDeckPersistence
  pass?: boolean
}

export interface CardDeckPersistence {
  pile: number[]
  discard: number[]
}

export interface FinalScoringAmount {
  scoringTrackVP: number[]
  staffCardsVP: number[]
  occupiedRoomsLevel4: number[]
  occupiedRoomsLevel3: number[]
  occupiedRoomsLevel2: number[]
  occupiedRoomsLevel1: number[]
  money: number[]
  dishesDrinks: number[]
  remainingGuests: number[]
}
