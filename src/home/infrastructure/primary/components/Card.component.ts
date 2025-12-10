import { defineComponent } from 'vue'

export interface CardProps {
  balance: string
  cardNumber: string
  cardHolder: string
  validThru: string
  variant?: 'primary' | 'secondary'
}

export default defineComponent({
  name: 'BankCard',
  props: {
    balance: {
      type: String,
      required: true,
    },
    cardNumber: {
      type: String,
      required: true,
    },
    cardHolder: {
      type: String,
      required: true,
    },
    validThru: {
      type: String,
      required: true,
    },
    variant: {
      type: String,
      default: 'primary',
      validator: (value: string) => ['primary', 'secondary'].includes(value),
    },
  },
  setup() {
    return {}
  },
})
