export interface User {
  id: number
  name: string
  role: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginCredentials {
  username?: string
  password?: string
}

export interface AppError {
  message: string
  code?: string
}
