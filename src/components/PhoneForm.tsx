import { useForm } from 'react-hook-form'
import styles from './PhoneForm.module.scss'

interface IPhoneForm {
	phone: string
}

interface PhoneFormProps {
	onSubmit: (phone: string) => void
	isLoading: boolean
}

export const PhoneForm = ({ onSubmit, isLoading }: PhoneFormProps) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<IPhoneForm>()

	const internalSubmit = (data: IPhoneForm) => {
		onSubmit(data.phone)
	}

	return (
		<div className={styles.wrapper}>
			<h1>Вход</h1>
			<p>Введите номер телефона для входа в личный кабинет</p>

			<form
				style={{ width: '100%' }}
				className={styles.form}
				onSubmit={handleSubmit(internalSubmit)}
			>
				<div className={styles.inputGroup}>
					<input
						type='text'
						placeholder='Телефон'
						disabled={isLoading}
						{...register('phone', {
							required: 'Поле является обязательным',
							pattern: {
								value: /^[0-9]+$/,
								message: 'Допустимы только цифры',
							},
						})}
					/>
					{errors.phone && (
						<span className={styles.error}>{errors.phone.message}</span>
					)}
				</div>

				<button type='submit' className={styles.button} disabled={isLoading}>
					{isLoading ? 'Загрузка...' : 'Продолжить'}
				</button>
			</form>
		</div>
	)
}
