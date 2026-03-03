import { useState, useRef } from 'react'
import { getPostData } from '../modal/postData'
import { ImageIcon, VideoIcon } from '../../assets/icons'
import './PostModal.scss'

function PostModal({ isOpen, onClose, onPost }) {
    const [content, setContent] = useState('')
    const [media, setMediaData] = useState(null)
    const imageInputRef = useRef(null)
    const videoInputRef = useRef(null)
    const pdfInputRef = useRef(null)


    if (!isOpen) return null

    const handlePost = () => {
        if (content.trim()) {
            const postData = getPostData(content, media)
            onPost(postData)
            setContent('')
            onClose()
        }
    }

    const handleMediaChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setMediaData(file)
        }
    }

    const resetPostData = () => {
        setContent('')
        setMediaData(null)
    }

    return (
        <div className="modal-overlay" onClick={() => { onClose(); resetPostData(); }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div className="user-profile">
                        <div className="avatar">A</div>
                        <div className="user-info">
                            <span className="name">Ashok Kumar</span>
                            <span className="visibility">Post to Anyone</span>
                        </div>
                    </div>
                    <span className="close-btn" onClick={() => { onClose(); resetPostData(); }}>&times;</span>
                </div>
                <div className={`modal-body ${media ? 'with-media' : ''}`} >

                    <textarea
                        placeholder="What do you want to talk about?"
                        className={`${media ? 'with-media' : ''}`}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        autoFocus
                    />

                    {!media &&
                        (<div className="modal-actions">
                            <button onClick={() => imageInputRef.current.click()} className="icon-btn mb-6">
                                <ImageIcon className='post-photo-icon' />
                            </button>
                            <button onClick={() => videoInputRef.current.click()} className="icon-btn mb-6">
                                <VideoIcon className='post-video-icon' />
                            </button>
                            <button onClick={() => pdfInputRef.current.click()} className="icon-btn">📄</button>
                            <button className="icon-btn">💼</button>
                            <input type="file" accept="image/*" hidden ref={imageInputRef} onChange={handleMediaChange} />
                            <input type="file" accept="video/*" hidden ref={videoInputRef} onChange={handleMediaChange} />
                            <input type="file" accept="application/pdf" hidden ref={pdfInputRef} onChange={handleMediaChange} />
                        </div>)}

                    {media && (
                        <div className="media-preview">
                            <span className="close-btn" onClick={() => setMediaData(null)}>&times;</span>
                            {media.type.startsWith('image') && <img src={URL.createObjectURL(media)} alt="Preview" />}
                            {media.type.startsWith('application/pdf') && <embed src={URL.createObjectURL(media)} type="application/pdf" />}
                            {media.type.startsWith('video') && <video src={URL.createObjectURL(media)} controls />}
                        </div>
                    )}
                </div>
                <div className="modal-footer">

                    <button
                        className="post-btn"
                        disabled={!content.trim()}
                        onClick={handlePost}
                    >
                        Post
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PostModal
