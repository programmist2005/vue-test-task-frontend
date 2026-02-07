<template>
  <div class="row mt-3">
    <div class="col-md-3">
      <input
        v-model="labelString"
        type="text"
        class="form-control"
        maxlength="50"
        @blur="validateAndSave(account as Account)"
        @keyup.enter="validateAndSave(account as Account)"
      />
    </div>
    <div class="col-md-2">
      <select
        v-model="account.type"
        class="form-select"
        aria-label="Выбор из двух вариантов"
        @change="validateAndSave(account as Account)"
      >
        <option value="" disabled>— выберите —</option>
        <option value="LDAP">LDAP</option>
        <option value="LOCAL">Локальная</option>
      </select>
    </div>
    <div class="col-md-6">
      <div class="row">
        <div :class="account.type === 'LOCAL' ? 'col-md-6' : 'col-md-12'">
          <input
            v-model="account.login"
            type="text"
            :class="['form-control', isLoginError ? 'is-invalid' : '']"
            maxlength="100"
            @blur="validateAndSave(account as Account)"
            @keyup.enter="validateAndSave(account as Account)"
          />
        </div>
        <div class="col-md-6" v-if="account.type === 'LOCAL'">
          <input
            v-model="account.password"
            type="password"
            :class="['form-control', isPasswordError ? 'is-invalid' : '']"
            maxlength="100"
            @blur="validateAndSave(account as Account)"
            @keyup.enter="validateAndSave(account as Account)"
          />
        </div>
      </div>
    </div>
    <div class="col-md-1">
      <button class="btn btn-outline-danger" @click="accountsStore.removeAccount(account.id)">
        <i class="bi bi-trash3"></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAccountsStore } from '@/stores/accounts'
import type { Account, AccountLabel } from '@/types/account'

const accountsStore = useAccountsStore()

const props = defineProps<{ account: Account }>()

const isLoginError = ref(false)
const isPasswordError = ref(false)

const labelString = ref(arrayToString(props.account.label))

watch(
  () => props.account.label,
  (newVal) => {
    labelString.value = arrayToString(newVal)
  },
  { deep: true },
)

function validateAndSave(account: Account) {
  const newLabels = stringToArray(labelString.value)
  const stored = accountsStore.accounts.find((a) => a.id === account.id)
  if (stored) {
    stored.label = newLabels
  }

  const login = account.login ?? ''
  const loginEmpty = login.trim().length === 0
  isLoginError.value = loginEmpty

  if (account.type === 'LOCAL') {
    const password = account.password ?? ''
    const passwordEmpty = password.trim().length === 0
    isPasswordError.value = passwordEmpty
  } else {
    isPasswordError.value = false
  }

  if (!isLoginError.value && !isPasswordError.value) {
    if (accountsStore.updateAccount) {
      accountsStore.updateAccount(stored ?? account)
    }
  }
}

function arrayToString(arr: AccountLabel[] | undefined) {
  if (!Array.isArray(arr) || arr.length === 0) return ''
  return arr.map((item) => item.text).join('; ')
}

function stringToArray(s: string | undefined): AccountLabel[] {
  if (!s) return []
  return s
    .split(';')
    .map((x) => ({ text: x.trim() }))
    .filter((x) => x.text.length > 0)
}
</script>
