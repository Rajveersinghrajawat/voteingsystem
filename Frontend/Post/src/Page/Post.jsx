import axios from 'axios'
import React, { useState } from 'react'

export default function Post({
  onCreatePost,
  token,
  data
}) {


  const [form, setForm] = useState({
    Title: '',
    Description: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (event) => {

    const { name, value } = event.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))

    setStatus('')

  }

  const handleSubmit = async (event) => {

    event.preventDefault()

    // Token Check
    if (!token) {

      setStatus('Please login first')

      return

    }

    // Validation
    if (
      !form.Title.trim() ||
      !form.Description.trim()
    ) {

      setStatus(
        'Please fill in both title and message.'
      )

      return

    }

    try {

      const PostData = {

        ...form,

        User: data?._id

      }

      // API Request
      const res = await axios.post(

        'http://localhost:4000/api/post/create',

        PostData,

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      )

      console.log(res.data)

      setStatus(
        res.data._message ||
        'Post Uploaded Successfully'
      )

      // Local UI Update
      onCreatePost?.(
        form.Title.trim(),
        form.Description.trim()
      )

      // Reset Form
      setForm({
        Title: '',
        Description: ''
      })

    }

    catch (error) {

      console.log(error)

      setStatus(

        error.response?.data?._message ||

        'Post Upload Failed'

      )

    }

  }

  return (

    <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-8">

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">

        <div>

          <p className="text-sm uppercase tracking-[0.35em] text-sky-400">
            Post Upload
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Create your post with title and message.
          </h1>

          <p className="mt-4 text-slate-400 sm:text-lg">
            Use the upload form to add a new post.
          </p>

          {
            !token && (

              <div className="mt-5 rounded-2xl bg-red-500/10 p-4 text-red-300 ring-1 ring-red-500/20">

                Please login to upload posts

              </div>

            )
          }

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl"
        >

          <div>

            <label className="block text-sm font-medium text-slate-300">
              Title
            </label>

            <input
              name="Title"
              value={form.Title}
              onChange={handleChange}
              placeholder="Enter post title"
              className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
            />

          </div>

          <div>

            <label className="block text-sm font-medium text-slate-300">
              Message
            </label>

            <textarea
              name="Description"
              rows="6"
              value={form.Description}
              onChange={handleChange}
              placeholder="Write your post message here"
              className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
            />

          </div>

          {
            status && (

              <div className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 ring-1 ring-emerald-500/20">

                {status}

              </div>

            )
          }

          <button
            type="submit"
            disabled={!token}
            className="inline-flex w-full justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >

            Upload Post

          </button>

        </form>

      </div>

    </div>

  )

}