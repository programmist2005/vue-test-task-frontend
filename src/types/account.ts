export interface AccountLabel {
  text: string
}

export interface Account {
  id: number
  label: AccountLabel[]
  type: 'LDAP' | 'LOCAL'
  login: string
  password: string | null
}
