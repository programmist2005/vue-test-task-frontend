import { defineStore } from 'pinia'
import type { Account } from '@/types/account'

const STORAGE_KEY = 'accounts-data'

export const useAccountsStore = defineStore('accountsStore', {
  state: () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    let accounts: Account[] = []
    let nextId = 1

    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        accounts = parsed.accounts || []
        nextId = parsed.nextId || 1
      } catch (e) {
        console.warn('Некорректные данные в localStorage')
      }
    }

    return {
      accounts,
      nextId,
    }
  },
  actions: {
    addAccount() {
      const newAccount: Account = {
        id: this.nextId++,
        label: [],
        type: 'LOCAL',
        login: '',
        password: '',
      }
      this.accounts.push(newAccount)
    },

    removeAccount(id: number) {
      this.accounts = this.accounts.filter((account) => account.id !== id)
      this.saveToStorage()
    },

    updateAccount(updated: Account) {
      const index = this.accounts.findIndex((acc) => acc.id === updated.id)
      if (index !== -1) {
        this.accounts[index] = {
          ...updated,
          password: updated.type === 'LDAP' ? null : updated.password,
        }
        this.saveToStorage()
      }
    },

    saveToStorage() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            accounts: this.accounts,
            nextId: this.nextId,
          }),
        )
      } catch (e) {
        console.warn('Ошибка сохранения в localStorage', e)
      }
    },
  },
})
