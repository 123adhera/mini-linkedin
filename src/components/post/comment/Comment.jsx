import { useState, useRef } from 'react'
import { ImageIcon } from '../../../assets/icons'
import './Comment.css'
import { getCommentData } from "../../modal/postData";

function Comment({ onComment }) {
    const [commentMedia, setCommentMedia] = useState(null)
    const [comment, setComment] = useState('')
    const imageInputRef = useRef(null)

    const handleMediaChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setCommentMedia(file)
        }
    }

    const handleCommentSubmit = () => {
        if (comment.trim() || commentMedia) {
            const commentData = getCommentData(comment, commentMedia);
            onComment(commentData);
            setComment('');
            setCommentMedia(null);
        }
    };

    return (
        <div className='comment-container'>
            <div className='user-profile'></div>
            <div className='comment-box'>

                <textarea
                    placeholder="Add a comment..."
                    className={`${commentMedia ? 'with-media' : ''}`}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    autoFocus
                />
                {commentMedia && (
                    <div className='media-preview'>
                        <span className='close-btn' onClick={() => setCommentMedia(null)}>&times;</span>
                        {commentMedia.type.startsWith('image') && <img src={URL.createObjectURL(commentMedia)} alt="Preview" />}
                    </div>
                )}

                {comment.length > 0 || commentMedia ? <div className='action-row'>
                    {!commentMedia ? <div className="modal-actions">
                        <button onClick={() => imageInputRef.current.click()} className="icon-btn">
                            <ImageIcon className='comment-photo-icon' />
                        </button>
                        <input type="file" accept="image/*" hidden ref={imageInputRef} onChange={handleMediaChange} />
                    </div> : null}

                    {comment.length > 0 ? <button className='cmt-btn' onClick={handleCommentSubmit}>Comment</button> : null}
                </div> : null}




            </div>

        </div>
    )
}

export default Comment