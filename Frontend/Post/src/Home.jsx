import axios from 'axios'
import React, {
    useEffect,
    useMemo,
    useState
} from 'react'

import Post from './Page/Post'
import Postlisting from './Page/Postlisting'

import { socket } from './socket'

export default function Home({ token, data }) {

    const [currentTab, setCurrentTab] = useState('upload')

    const [posts, setPosts] = useState([])

    const [comments, setComments] = useState([])

    const [loading, setLoading] = useState(false)

    const [votes, setVotes] = useState([])

    const currentUser = data?.UserName


    useEffect(() => {

        const fetchPosts = async () => {

            try {

                setLoading(true)

                const res = await axios.get(
                    'http://localhost:4000/api/post/view'
                )

                setPosts(
                    res.data._data || []
                )

            }

            catch (error) {

                console.log(error)

            }

            finally {

                setLoading(false)

            }

        }

        fetchPosts()

    }, [])

    useEffect(() => {

        const fetchComments = async () => {

            try {

                const res = await axios.get(
                    'http://localhost:4000/api/post/commentview'
                )

                setComments(
                    res.data._data || []
                )

            }

            catch (error) {

                console.log(error)

            }

        }

        fetchComments()

    }, [])

    useEffect(() => {

        socket.connect()

        socket.on('connect', () => {

            console.log(
                'Socket Connected:',
                socket.id
            )

        })

        return () => {

            socket.disconnect()

        }

    }, [])

    useEffect(() => {

        socket.on(

            'newPost',

            (newPost) => {

                setPosts((prev) => {

                    const exists = prev.find(
                        (item) => item._id === newPost._id
                    )

                    if (exists) return prev

                    return [

                        newPost,
                        ...prev

                    ]

                })

            }

        )

        return () => {

            socket.off('newPost')

        }

    }, [])

    useEffect(() => {

        socket.on(

            'newComment',

            (newComment) => {

                setComments((prev) => {

                    const exists = prev.find(
                        (item) => item._id === newComment._id
                    )

                    if (exists) return prev

                    return [

                        newComment,
                        ...prev

                    ]

                })

            }

        )

        return () => {

            socket.off('newComment')

        }

    }, [])

    useEffect(() => {

        const fetchVotes = async () => {

            try {
                await axios.get('http://localhost:4000/api/post/voteview')
                    .then((res) => {
                        setVotes(res.data._data || [])
                    })

            }

            catch (error) {

                console.log(error)

            }

        }

        fetchVotes()

    }, [])


    const sortedPosts = useMemo(() => {

        const updatedPosts = posts.map((post) => {

            const postComments = comments.filter(

                (comment) =>

                    comment?.Title?._id === post._id ||

                    comment?.Title === post._id

            );

            const postVotes = votes.filter((vote) => {

                const votePostId =
                    vote?.Title?._id || vote?.Title;

                return votePostId === post._id;

            });

            const totalLikes = postVotes.filter(

                (vote) => vote?.VoteType === 'Like'

            ).length;

            const likedByCurrentUser = postVotes.some((vote) => {

                const voteUserId =
                    vote?.User?._id || vote?.User;

                return (

                    voteUserId === data?._id &&

                    vote?.VoteType === 'Like'

                );

            });

            return {

                ...post,

                comments: postComments,

                likes: totalLikes,

                liked: likedByCurrentUser

            };

        });

        return updatedPosts.reverse();

    }, [posts, comments, votes, data]);

    const createPost = async (Title, Description) => {

        try {

            const payload = { Title, Description, User: data?._id }

            await axios.post('http://localhost:4000/api/post/create', payload,

                {
                    headers: {
                        token
                    }
                }

            )

        }

        catch (error) {

            console.log(error)

        }

    }

    const toggleLike = async (postId) => {

        try {

            const payload = {

                Title: postId

            };

            const res = await axios.post(

                'http://localhost:4000/api/post/vote',

                payload,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setPosts((prev) =>

                prev.map((post) =>

                    post._id === postId

                        ? {

                            ...post,

                            likes: res.data.likes,

                            liked: res.data.liked

                        }

                        : post

                )

            );

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        socket.on('voteUpdate', (data) => {

            setVotes((prev) => {

                const filteredVotes = prev.filter((vote) => {

                    const votePostId =
                        vote?.Title?._id || vote?.Title;

                    const voteUserId =
                        vote?.User?._id || vote?.User;

                    return !(

                        votePostId === data.postId &&

                        voteUserId === data.userId

                    );

                });

                // unlike
                if (!data.liked) {

                    return filteredVotes;

                }

                // like
                return [

                    ...filteredVotes,

                    {
                        _id: Date.now(),

                        Title: data.postId,

                        User: data.userId,

                        VoteType: 'Like'
                    }

                ];

            });

        });

        return () => {

            socket.off('voteUpdate');

        };

    }, []);

    const addComment = async (postId, text) => {

        if (!text.trim()) return

        try {

            const payload = {

                Title: postId,

                massage: text,

                User: data?._id

            }

            await axios.post(

                'http://localhost:4000/api/post/comment',

                payload,

                {
                    headers: {
                        token
                    }
                }

            )

        }

        catch (error) {

            console.log(error)

        }

    }

    return (

        <div className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl space-y-8">

                {/* HEADER */}
                <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <p className="text-sm uppercase tracking-[0.35em] text-sky-400">

                                Post Dashboard

                            </p>

                            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">

                                Upload posts or browse the listing.

                            </h1>

                        </div>

                        <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">

                            Signed in as

                            <span className="ml-2 font-semibold text-white">

                                {
                                    currentUser ||
                                    'Guest'
                                }

                            </span>

                        </div>

                    </div>

                    {/* TABS */}
                    <div className="mt-6 flex flex-wrap gap-3">

                        <button
                            type="button"
                            onClick={() =>
                                setCurrentTab('upload')
                            }
                            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${currentTab === 'upload'
                                ? 'bg-sky-500 text-slate-950'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                }`}
                        >

                            Upload Post

                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setCurrentTab('listing')
                            }
                            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${currentTab === 'listing'
                                ? 'bg-sky-500 text-slate-950'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                }`}
                        >

                            Post Listing

                        </button>

                    </div>

                </header>

                {/* CONTENT */}
                {
                    currentTab === 'upload' ? (

                        <Post
                            token={token}
                            data={data}
                            onCreatePost={createPost}
                        />

                    ) : (

                        <>
                            {
                                loading ? (

                                    <div className="text-center text-slate-400">

                                        Loading posts...

                                    </div>

                                ) : (

                                    <Postlisting
                                        posts={sortedPosts}
                                        onToggleLike={toggleLike}
                                        onAddComment={addComment}
                                        currentUser={currentUser}
                                    />

                                )
                            }
                        </>

                    )
                }

            </div>

        </div>

    )

}