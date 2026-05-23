import React, { useState } from 'react'

export default function Postlisting({ posts, onToggleLike, onAddComment, currentUser }) {
  const [commentDrafts, setCommentDrafts] = useState({})

  const handleCommentChange = (postId, value) => {
    setCommentDrafts(prev => ({ ...prev, [postId]: value }))
  }

  const handleSubmitComment = (event, postId) => {
    event.preventDefault()
    const commentText = (commentDrafts[postId] || '').trim()
    if (!commentText) return
    onAddComment?.(postId, commentText)
    setCommentDrafts(prev => ({ ...prev, [postId]: '' }))
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Post Listing</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Browse posts with comments and voting.</h2>
          </div>
          <span className="rounded-full bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
            Viewing {posts.length} posts
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {posts.map(post => {
          const liked = post.liked;
          console.log(liked);
          return (
            <article key={post._id} className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-xl shadow-slate-950/20">
              <div className="p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Author: {post.User?.UserName}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{post.Title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="rounded-full bg-slate-950/70 px-3 py-1">{post.likes} likes</span>
                    <span className="rounded-full bg-slate-950/70 px-3 py-1">
                      {post.comments?.length || 0} comments
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-slate-300">{post.Description}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">

                  <button
                    type="button"
                    onClick={() => onToggleLike?.(post._id)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${liked
                        ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-green-500/40 scale-105'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                      }`}
                  >

                    {liked ? 'Unlike' : 'Like'}

                    <span
                      className={`rounded-full px-2 py-1 text-xs font-bold ${liked
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-950/70 text-slate-300'
                        }`}
                    >
                      {post.likes || 0}
                    </span>

                  </button>

                  <span
                    className={`text-sm transition ${liked
                        ? 'text-emerald-400'
                        : 'text-slate-400'
                      }`}
                  >

                    {
                      liked
                        ? 'You liked this post'
                        : 'Tap to like the post'
                    }

                  </span>

                </div>

              </div>

              <div className="space-y-4 border-t border-slate-800 bg-slate-950/80 p-6">
                <div className="space-y-3">
                  {
                    post.comments?.length > 0 ? (

                      post.comments.map((comment) => (

                        <div
                          key={comment._id}
                          className="rounded-3xl bg-slate-900/80 p-4"
                        >

                          <div className="flex items-center justify-between text-sm text-slate-400">

                            <span className="font-semibold text-white">
                              {comment.User?.UserName || 'Gust'}
                            </span>

                            <span>
                              {
                                new Date(comment.createdAt)
                                  .toLocaleString()
                              }
                            </span>

                          </div>

                          <p className="mt-2 text-slate-300">
                            {comment.massage}
                          </p>

                        </div>

                      ))

                    ) : (

                      <div className="rounded-3xl bg-slate-900/80 p-4 text-slate-500">

                        No comments yet. Add the first one.

                      </div>

                    )
                  }
                </div>

                <form onSubmit={event => handleSubmitComment(event, post._id)} className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <input
                    type="text"
                    value={commentDrafts[post._id] || ''}
                    onChange={event => handleCommentChange(post._id, event.target.value)}
                    placeholder="Write a comment..."
                    className="rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-200 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                  />
                  <button
                    type="submit"
                    className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    Comment
                  </button>
                </form>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
