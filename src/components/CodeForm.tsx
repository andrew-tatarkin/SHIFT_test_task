import { useForm } from 'react-hook-form'
import styles from './CodeForm.module.scss'

interface ICodeForm {
	code: string
}

interface CodeFormProps {
	phone: string // Показываю номер на который ушел код
	onSubmit: (code: string) => void
	isLoading: boolean
}

export const CodeForm = ({ phone, onSubmit, isLoading }: CodeFormProps) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ICodeForm>()

	return (
		<div className={styles.wrapper}>
			<h1>Вход</h1>
			<p>
				Введите проверочный код для входа в личный кабинет для номера {phone}
			</p>

			<form onSubmit={handleSubmit(data => onSubmit(data.code))}>
				<div className={styles.inputGroup}>
					<input
						type='text'
						placeholder='Проверочный код'
						{...register('code', {
							required: 'Код должен содержать 6 цифр',
							pattern: { value: /^[0-9]{6}$/, message: 'Введите 6 цифр' },
						})}
					/>
					{errors.code && (
						<span style={{ color: 'red' }}>{errors.code.message}</span>
					)}
				</div>

				<button type='submit' className={styles.button} disabled={isLoading}>
					Войти
				</button>
			</form>

			<div className={styles.resend}>Запросить код еще раз</div>
		</div>
	)
}
