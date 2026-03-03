import { useState } from 'react'
import Post from './post/Post'
import Profile from './profile/Profile'
import CreatePost from './post-modal/CreatePost'
import PostModal from './post-modal/PostModal'
import './Dashboard.scss'

function Dashboard() {
    const [posts, setPosts] = useState([
        { id: 1, author: "Jane Doe", content: "Just finished a great project using React!", timestamp: "2h ago", likecount: 12, commentcount: 4, isLiked: false, comment: [] },
        { id: 2, author: "John Smith", content: "Looking for new opportunities in frontend development.", timestamp: "5h ago", likecount: 8, commentcount: 2, isLiked: false, comment: [] }
    ])
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleOpenModal = () => setIsModalOpen(true)
    const handleCloseModal = () => setIsModalOpen(false)

    const handleCreatePost = (postData) => {
        const newPost = {
            ...postData,
            id: Date.now(),
            author: "Ashok Kumar"
        }
        setPosts([newPost, ...posts])
    }

    const updateLikeEvent = (postId, isLiked) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, isLiked: !isLiked, likecount: post.likecount + (isLiked ? -1 : 1) }
                : post
        ))
    }

    const updateCommentEvent = (postId, comment) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, comment: [...post.comment, { ...comment, author: "Ashok Kumar" }], commentcount: post.commentcount + 1 }
                : post
        ))
    }

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <div className="container navbar-subcontainer">
                    <h1>Mini LinkedIn</h1>
                    <ul>
                        <li>Home</li>
                        <li>Network</li>
                        <li>Jobs</li>
                        <li>Messaging</li>
                        <li>Notifications</li>
                        <li>Me</li>
                    </ul>
                </div>
            </nav>

            <div className="dashboard-content container">
                <aside className="sidebar-left">
                    <Profile />
                </aside>

                <main className="feed">
                    <CreatePost onClick={handleOpenModal} />

                    {posts.map(post => (
                        <Post
                            key={post.id}
                            author={post.author}
                            postData={post}
                            timestamp={post.timestamp}
                            onLike={updateLikeEvent}
                            onComment={updateCommentEvent}
                        />
                    ))}
                </main>

                <aside className="sidebar-right">
                    <h3>LinkedIn News</h3>
                    <ul>
                        <li>Top news regarding tech...</li>
                        <li>New features released...</li>
                        <li>Career advice...</li>
                    </ul>
                </aside>
            </div>

            <PostModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onPost={handleCreatePost}
            />
        </div>
    )
}

export default Dashboard
