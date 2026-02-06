<template>
  <div class="py-5">
    <div class="row g-3 align-items-center">
      <div class="col-auto">
        <h2>Учетные записи</h2>
      </div>
      <div class="col-auto">
        <button class="btn btn btn-outline-success btn-lg" @click="accountsStore.addAccount()">
          +
        </button>
      </div>
    </div>
    <div class="row mt-3">
      <div class="alert alert-light" role="alert">
        <i class="bi bi-question-circle"></i> Для указания нескольких меток для одной пары
        логин/пароль используйте разделитель <b>;</b>
      </div>
    </div>
    <div class="row mt-3">
      <div class="col-md-3">Метка</div>
      <div class="col-md-2">Тип записи</div>
      <div class="col-md-6">
        <div class="row">
          <div class="col-md-6">Логин</div>
          <div class="col-md-6">Пароль</div>
        </div>
      </div>
      <div class="col-md-1"></div>
    </div>
    <Account v-for="account in accountsStore.accounts" :key="account.id" :account="account" />
    <div v-if="!accountsStore.accounts.length" class="row mt-3">
      <div class="alert alert-light" role="alert">
        <i class="bi bi-exclamation-circle"></i> Нет ни одного аккаунта
      </div>
    </div>
  </div>

  <!--{{ accountsStore.accounts }}-->
</template>

<script setup lang="ts">
import { useAccountsStore } from '@/stores/accounts'
import Account from '@/components/account.vue'

const accountsStore = useAccountsStore()
</script>
