import { LikeIcon, CommentIcon, ShareIcon, LikeReactionIcon, EmpathyReactionIcon, SupportReactionIcon, PraiseReactionIcon, InterestReactionIcon } from '../../assets/icons'
import './Post.scss'
import Comment from './comment/Comment'
import { useState, useMemo } from 'react'

const REACTION_MAP = {
    like: { icon: LikeReactionIcon, label: 'Like', color: '#0a66c2' },
    love: { icon: EmpathyReactionIcon, label: 'Love', color: '#ac3e16' },
    support: { icon: SupportReactionIcon, label: 'Support', color: '#7a5195' },
    celebrate: { icon: PraiseReactionIcon, label: 'Celebrate', color: '#44712e' },
    insightful: { icon: InterestReactionIcon, label: 'Insightful', color: '#915907' }
};

function Post({ author, postData, timestamp, onLike, onComment }) {
    const [toggleComment, setToggleComment] = useState(false)
    const [selectedReaction, setSelectedReaction] = useState(postData.isLiked ? 'like' : null);

    const activeReaction = useMemo(() => {
        return selectedReaction ? REACTION_MAP[selectedReaction] : null;
    }, [selectedReaction]);

    const handleReaction = (type) => {
        if (selectedReaction === type) {
            setSelectedReaction(null);
            onLike(postData.id, true); // Unlike
        } else {
            setSelectedReaction(type);
            onLike(postData.id, false); // Like with specific reaction (or just toggle like in current API)
        }
    };

    return (
        <div className="post-card">
            <div className="post-header">
                <div className="author-avatar">{author ? author[0] : 'U'}</div>
                <div className="post-info">
                    <h3>{author || 'Unknown User'}</h3>
                    <span className="timestamp">{timestamp || 'Just now'}</span>
                </div>
            </div>
            <div className="post-content">
                <p>{postData.content || 'This is a sample post.'}</p>
            </div>
            <div className="media-preview">
                {postData?.mediaType?.startsWith('image') && <img src={postData.media} alt="" />}
                {postData?.mediaType?.startsWith('application/pdf') && <embed src={postData.media} type="application/pdf" />}
                {postData?.mediaType?.startsWith('video') && <video src={postData.media} controls />}
            </div>
            <div className="post-stats">
                {(postData.likecount > 0 || postData.isLiked) && (
                    <div className="reactions-icons">
                        <LikeReactionIcon className="reaction-icon" />
                        <EmpathyReactionIcon className="reaction-icon" />
                        <span className="stat-item">{postData.likecount}</span>
                    </div>
                )}
                <div className="comment-stats">
                    {postData.commentcount > 0 && <span className="stat-item">{postData.commentcount} comments</span>}
                </div>
            </div>
            <div className="post-actions">
                <div className="action-btn-container">
                    <div className="reaction-popup">
                        <LikeReactionIcon className="reaction-icon" onClick={() => handleReaction('like')} />
                        <EmpathyReactionIcon className="reaction-icon" onClick={() => handleReaction('love')} />
                        <SupportReactionIcon className="reaction-icon" onClick={() => handleReaction('support')} />
                        <PraiseReactionIcon className="reaction-icon" onClick={() => handleReaction('celebrate')} />
                        <InterestReactionIcon className="reaction-icon" onClick={() => handleReaction('insightful')} />
                    </div>
                    <button
                        className={`action-btn ${selectedReaction ? 'active' : ''}`}
                        onClick={() => handleReaction(selectedReaction || 'like')}
                    >
                        {activeReaction ? (
                            <activeReaction.icon className="icon" />
                        ) : (
                            <LikeIcon className="icon" />
                        )}
                        <span style={{ color: activeReaction ? activeReaction.color : 'rgba(0, 0, 0, 0.6)' }}>
                            {activeReaction ? activeReaction.label : 'Like'}
                        </span>
                    </button>
                </div>
                <button className="action-btn" onClick={() => setToggleComment(!toggleComment)}>
                    <CommentIcon className="icon" />
                    <span>Comment</span>
                </button>
                <button className="action-btn">
                    <ShareIcon className="icon" />
                    <span>Share</span>
                </button>
            </div>
            {toggleComment && <Comment onComment={(comment) => { onComment(postData.id, comment); setToggleComment(!toggleComment) }} />}

            {postData.comment.length > 0 && (
                <div className="comments-section">
                    {postData.comment.map((comment, index) => (
                        <div key={index} className="comment-item">
                            <div className="comment-author-container">
                                <div className="comment-author-avatar">
                                    {comment.author ? comment.author[0] : 'U'}
                                </div>
                                <div className="comment-author-info">
                                    <span className="comment-author-name">{comment.author || 'Unknown User'}</span>
                                    <span className="comment-timestamp">{comment.timestamp || 'Just now'}</span>
                                </div>
                            </div>
                            <div className="comment-bubble">
                                <p>{comment.content || 'This is a sample comment.'}</p>
                                {comment.media && (
                                    <div className="media-preview">
                                        {comment.mediaType?.startsWith('image') && <img src={comment.media} alt="" />}
                                        {comment.mediaType?.startsWith('application/pdf') && <embed src={comment.media} type="application/pdf" />}
                                        {comment.mediaType?.startsWith('video') && <video src={comment.media} controls />}
                                    </div>
                                )}
                            </div>
                            <div className="comment-actions">
                                <button className="comment-action-btn">Like</button>
                                <span className="separator">|</span>
                                <button className="comment-action-btn">Reply</button>
                                {comment.likecount > 0 && (
                                    <span className="comment-likes-count">
                                        • {comment.likecount} likes
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Post
