import http from './http'

export const usersApi = {
  me: () => http.get('/users/me').then((res) => res.data),
  updateSettings: (payload) => http.put('/users/me/settings', payload).then((res) => res.data),
  // Returns { token, user }: older tokens (other devices) are revoked, this session continues with the new token
  changePassword: (payload) => http.put('/users/me/password', payload).then((res) => res.data),
  // { currentPassword } → { recoveryCode } (the old code stops working)
  regenerateRecoveryCode: (payload) => http.post('/users/me/recovery-code', payload).then((res) => res.data),
  // { currentPassword, username }: deletes the account and all its data for good
  deleteAccount: (payload) => http.delete('/users/me', { data: payload }),
}
