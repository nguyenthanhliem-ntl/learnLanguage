import http from './http'

export const authApi = {
  login: (payload) => http.post('/auth/login', payload).then((res) => res.data),
  // Returns { token, user, recoveryCode }: the recovery code is only sent here, show it once
  register: (payload) => http.post('/auth/register', payload).then((res) => res.data),
  // { username, recoveryCode, newPassword } → { token, user, recoveryCode } (a new code; the one used stops working)
  resetPassword: (payload) => http.post('/auth/reset-password', payload).then((res) => res.data),
}
