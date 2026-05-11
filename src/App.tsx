import { useState, useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import { AuthForm } from './components/AuthForm'
import { createOtp, verifyOtp } from './api/auth'

function App() {
	const [step, setStep] = useState<'phone' | 'code'>('phone')
	const [phone, setPhone] = useState('')
	const [timer, setTimer] = useState(0)
	const [serverError, setServerError] = useState<string | null>(null)

	// Эффект обратного отсчета
	useEffect(() => {
		let interval: any
		if (timer > 0) {
			interval = setInterval(() => {
				setTimer(prev => prev - 1)
			}, 1000)
		}
		return () => clearInterval(interval)
	}, [timer])

	const otpMutation = useMutation({
		mutationFn: (phoneValue: string) => createOtp(phoneValue),
		onMutate: () => setServerError(null),
		onSuccess: (_, phoneValue) => {
			setPhone(phoneValue)
			setStep('code')
			setTimer(60)
		},
		onError: (error: any) => {
			const errorCode = error.response?.status || 'network error'
			setServerError(`Произошла ошибка (${errorCode}). Попробуйте позже.`)
		},
	})

	// const otpMutation = useMutation({
	// 	mutationFn: async (phoneValue: string) => {
	// 		console.log('Имитация SMS на номер:', phoneValue)
	// 		return { success: true }
	// 	},
	// 	onSuccess: (_, phoneValue) => {
	// 		setPhone(phoneValue)
	// 		setStep('code')
	// 		setTimer(60)
	// 	},
	// 	onError: (error: any) => {
	// 		alert(error.response?.data?.reason || error.message || 'Ошибка сервера')
	// 	},
	// })

	const loginMutation = useMutation({
		mutationFn: (code: string) => verifyOtp(phone, code),
		onMutate: () => setServerError(null),
		onSuccess: data => {
			console.log('Успешный вход! Токен:', data.token)
			// alert('Вы успешно вошли!')
		},
		onError: (error: any) => {
			if (error.response?.status === 400) {
				setServerError('Неверный код (400). Проверьте цифры.')
			} else {
				setServerError(
					`Произошла ошибка (${error.response?.status}). Попробуйте позже.`,
				)
			}
		},
	})

	const handleResendCode = () => {
		if (timer === 0) {
			otpMutation.mutate(phone)
		}
	}

	return (
		<div className='App'>
			<AuthForm
				step={step}
				phone={phone}
				timer={timer}
				serverError={serverError}
				onResendCode={handleResendCode}
				onSubmitPhone={p => otpMutation.mutate(p)}
				onSubmitCode={c => loginMutation.mutate(c)}
				isLoading={otpMutation.isPending || loginMutation.isPending}
			/>
		</div>
	)
}

export default App
