import { ImageIcon, VideoIcon, ArticleIcon } from '../../assets/icons'
import './CreatePost.scss'

function CreatePost({ onClick }) {
    return (
        <div className="create-post-card">
            <div className="input-row">
                <div className="avatar">A</div>
                <button className="post-trigger" onClick={onClick}>
                    Start a post
                </button>
            </div>
            <div className="action-row">
                <button className="action-btn">
                    <ImageIcon className="icon post-photo" />
                    <span>Photo</span>
                </button>
                <button className="action-btn">
                    <VideoIcon className="icon post-video" />
                    <span>Video</span>
                </button>
                <button className="action-btn">
                    <ArticleIcon className="icon post-article" />
                    <span>Write article</span>
                </button>
            </div>
        </div>
    )
}

export default CreatePost
