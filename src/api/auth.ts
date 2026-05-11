import api from './instance'

export const createOtp = async (phone: string) => {
	const { data } = await api.post('/auth/otp', { phone })
	return data
}

export const verifyOtp = async (phone: string, code: string) => {
	const { data } = await api.post('/users/signin', { phone, code })
	return data
}
