export interface RegisterRequest {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  phone?: string
}

export interface RegisterResponse {
  status: boolean
  message: string
}

export interface SendEmailVerificationRequest {
  email: string
}

export interface ConfirmEmailVerificationRequest {
  email: string
  code: string
}

export interface ConfirmEmailVerificationResponse {
  status: boolean
  message: string
}
export interface LoginRequest {
  username: string
  password: string
}
// The user object the backend returns (login, register, profile)
export interface AppUser {
  id: string
  username: string
  email: string | null
  phone: string | null
  firstName: string
  lastName: string
  profilePhoto: string | null
  emailVerified: boolean
  phoneVerified: boolean
  role: "USER" | "ADMIN" | "SUPER_ADMIN"
  createdAt: string
}

export interface LoginResponse {
  user: AppUser
  token: string
}
export interface ForgotPasswordRequest {
  email: string
  redirectUrl?: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
  confirmPassword: string
}