import { useForm } from 'react-hook-form'
import styles from './AuthForm.module.scss'

interface IAuthForm {
	phone: string
	code: string
}

interface AuthFormProps {
	step: 'phone' | 'code'
	timer: number
	onResendCode: () => void
	onSubmitPhone: (phone: string) => void
	onSubmitCode: (code: string) => void
	isLoading: boolean
	serverError: string | null
}

export const AuthForm = ({
	step,
	timer,
	onResendCode,
	onSubmitPhone,
	onSubmitCode,
	isLoading,
	serverError,
}: AuthFormProps) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
		watch,
	} = useForm<IAuthForm>({
		defaultValues: { phone: '', code: '' },
	})

	const phoneValue = watch('phone')

	const onFormSubmit = (data: IAuthForm) => {
		if (step === 'phone') {
			onSubmitPhone(data.phone)
		} else {
			onSubmitCode(data.code)
		}
	}

	return (
		<div className={styles.wrapper}>
			<h1>Вход</h1>
			<p>
				{step === 'phone'
					? 'Введите номер телефона для входа в личный кабинет'
					: 'Введите проверочный код для входа в личный кабинет'}
			</p>

			<form className={styles.form} onSubmit={handleSubmit(onFormSubmit)}>
				<div className={styles.inputGroup}>
					<input
						type='tel'
						placeholder='Телефон'
						readOnly={step === 'code' || isLoading}
						{...register('phone', {
							required: 'Поле является обязательным',
							pattern: { value: /^[0-9]+$/, message: 'Допустимы только цифры' },
						})}
					/>
					{errors.phone && (
						<span className={styles.error}>{errors.phone.message}</span>
					)}

					{step === 'code' && (
						<>
							<input
								type='text'
								placeholder='Проверочный код'
								autoFocus
								{...register('code', {
									required: 'Код должен содержать 6 цифр',
									pattern: { value: /^[0-9]{6}$/, message: 'Введите 6 цифр' },
								})}
							/>
							{errors.code && (
								<span className={styles.error}>{errors.code.message}</span>
							)}
						</>
					)}

					{/* Вывод ошибки сервера */}
					{serverError && (
						<div className={styles.serverError}>{serverError}</div>
					)}
				</div>

				<button type='submit' className={styles.button} disabled={isLoading}>
					{isLoading
						? 'Загрузка...'
						: step === 'phone'
							? 'Продолжить'
							: 'Войти'}
				</button>
			</form>

			{step === 'code' && (
				<div className={styles.resendContainer}>
					{timer > 0 ? (
						<p className={styles.timerText}>
							Запросить код повторно можно через {timer} секунд
						</p>
					) : (
						<button
							type='button'
							onClick={onResendCode}
							className={styles.resendButton}
						>
							Запросить код ещё раз
						</button>
					)}
				</div>
			)}
		</div>
	)
}
