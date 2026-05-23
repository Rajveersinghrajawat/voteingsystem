import axios from 'axios'
import React, { useState } from 'react'

export default function Login({ onLogin, token, setToken }) {
    const [form, setForm] = useState({ UserEmail: '', UserPassword: '' })
    const [error, setError] = useState('')
    const [massage, setmassage] = useState('')

    console.log(token);

    const handleChange = e => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        setError('')
    }

    const handleSubmit = e => {
        e.preventDefault()
        if (!form.UserEmail.trim() || !form.UserPassword.trim()) {
            setError('Please enter your username/email and password')
            return
        }

        axios.post('http://localhost:4000/api/auth/login', form)
            .then((res) => {
                setToken(res.data.token);
                localStorage.setItem("token", res.data.token);
                setmassage(res.data.message)
            })
        setError('')

        setForm({ UserEmail: '', UserPassword: '' });
        onLogin?.(form)
    }

    return (
        <div className="mx-auto my-5 max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
            <a href="/register">
                <p className="mt-2 text-sm text-blue-300">Register User</p>
            </a>

            <p className="mt-2 text-sm text-slate-400">Login with your username or email.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block text-sm text-slate-300">
                    Username or Email
                    <input
                        name="UserEmail"
                        value={form.UserEmail}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-sky-400"
                        placeholder="yourname or you@example.com"
                    />
                </label>

                <label className="block text-sm text-slate-300">
                    Password
                    <input
                        type="password"
                        name="UserPassword"
                        value={form.UserPassword}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-sky-400"
                        placeholder="password"
                    />
                </label>

                {error && <div className="rounded-xl bg-rose-600/10 px-3 py-2 text-sm text-rose-300">{error}</div>}

                {massage && <div className="rounded-xl bg-green-600 px-3 py-2 text-sm text-white-300">{massage}</div>}

                <button className="mt-2 w-full rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-slate-950 hover:bg-sky-400">
                    Sign in
                </button>
            </form>
        </div>
    )
}
