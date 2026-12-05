import http from './http'

export const usersApi = {
  me: () => http.get('/users/me').then((res) => res.data),
  updateSettings: (payload) => http.put('/users/me/settings', payload).then((res) => res.data),
  // Returns { token, user }: older tokens (other devices) are revoked, this session continues with the new token
  changePassword: (payload) => http.put('/users/me/password', payload).then((res) => res.data),
}
