//  Запрос OTP
export interface OtpRequest {
	phone: string
}

// Вход
export interface SignInRequest {
	phone: string
	code: string
}

// Данные пользователя
export interface UserResponse {
	id: number
	phone: string
	name?: string
}
