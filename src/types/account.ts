export interface Account {
  id: number
  label: string[]
  type: 'LDAP' | 'LOCAL'
  login: string
  password: string | null
}
