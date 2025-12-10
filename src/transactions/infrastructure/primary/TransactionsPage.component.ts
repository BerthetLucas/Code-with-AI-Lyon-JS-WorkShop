import { defineComponent, ref } from 'vue'

interface Account {
  type: 'courant' | 'epargne'
  balance: number
}

interface Transaction {
  description: string
  identifier: string
  type: string
  account: string
  date: string
  amount: number
}

export default defineComponent({
  name: 'TransactionsPage',
  setup() {
    const accounts = ref<Account[]>([
      { type: 'courant', balance: 5756 },
      { type: 'epargne', balance: 5756 },
    ])

    const transactions = ref<Transaction[]>([
      {
        description: 'Cloth&Co',
        identifier: '#12548796',
        type: 'Shopping',
        account: 'Compte courant',
        date: '28 Mars 2025',
        amount: -2500,
      },
      {
        description: 'Freepik Sales',
        identifier: '#12548796',
        type: 'Virement',
        account: 'Compte courant',
        date: '25 Février 2025',
        amount: 750,
      },
      {
        description: 'Mobile Service',
        identifier: '#12548796',
        type: 'Service',
        account: 'Compte courant',
        date: '20 Janvier 2025',
        amount: -150,
      },
      {
        description: 'Wilson',
        identifier: '#12548796',
        type: 'Virement',
        account: 'Compte courant',
        date: '15 Janvier 2025',
        amount: -1050,
      },
      {
        description: 'Emilly',
        identifier: '#12548796',
        type: 'Virement',
        account: 'Compte courant',
        date: '14 Janvier 2025',
        amount: 840,
      },
      {
        description: 'Emilly',
        identifier: '#12548796',
        type: 'Virement',
        account: 'Compte épargne',
        date: '14 Janvier 2025',
        amount: 840,
      },
    ])

    const handleNewTransfer = () => {
      console.log('Nouveau virement')
    }

    return {
      accounts,
      transactions,
      handleNewTransfer,
    }
  },
})
