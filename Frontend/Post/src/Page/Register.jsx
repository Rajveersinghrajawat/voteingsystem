import axios from 'axios'
import React, { useState } from 'react'

export default function Register({ onRegister }) {

	const [form, setForm] = useState({
		UserName: '',
		UserEmail: '',
		UserPassword: '',
		UserPhone: ''
	})

	const [error, setError] = useState('')
	const [success, setSuccess] = useState('')

	const handleChange = (e) => {

		const { name, value } = e.target

		setForm((prev) => ({
			...prev,
			[name]: value
		}))

		setError('')
		setSuccess('')
	}

	const handleSubmit = async (e) => {

		e.preventDefault()

		if (
			!form.UserName.trim() ||
			!form.UserEmail.trim() ||
			!form.UserPassword.trim()
		) {

			setError('All fields are required')
			return
		}

		try {

			const res = await axios.post(
				'http://localhost:4000/api/auth/register',
				form
			)

			setSuccess(res.data._massage)

			onRegister?.({
				UserName: form.UserName.trim(),
				UserEmail: form.UserEmail.trim()
			})

			setForm({
				UserName: '',
				UserEmail: '',
				UserPassword: '',
				UserPhone: ''
			})

		}
		catch (error) {

			console.log(error)

			setError(
				error.response?.data?._message ||
				'Something went wrong'
			)

		}

	}

	return (
		<div className="mx-auto my-5 max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl">

			<h2 className="text-2xl font-semibold text-white">
				Create account
			</h2>

			<form onSubmit={handleSubmit} className="mt-6 space-y-4">

				<input
					name="UserName"
					value={form.UserName}
					onChange={handleChange}
					placeholder="Username"
					className="w-full rounded-xl p-3"
				/>

				<input
					name="UserEmail"
					type="email"
					value={form.UserEmail}
					onChange={handleChange}
					placeholder="Email"
					className="w-full rounded-xl p-3"
				/>

				<input
					name="UserPassword"
					type="password"
					value={form.UserPassword}
					onChange={handleChange}
					placeholder="Password"
					className="w-full rounded-xl p-3"
				/>

				<input
					name="UserPhone"
					type="tel"
					value={form.UserPhone}
					onChange={handleChange}
					placeholder="Phone Number"
					className="w-full rounded-xl p-3"
				/>

				{
					error &&
					<p className="text-red-500">
						{error}
					</p>
				}

				{
					success &&
					<p className="text-green-500">
						{success}
					</p>
				}

				<button className="w-full rounded-xl bg-sky-500 p-3">
					Register
				</button>

			</form>

		</div>
	)
}