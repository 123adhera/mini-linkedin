export const getPostData = (content, media) => {
    return {
        content: content,
        media: media ? URL.createObjectURL(media) : null,
        mediaType: media ? media.type : null,
        timestamp: new Date().toISOString(),
        comment: [],
        likecount: 0,
        isLiked: false,
        commentcount: 0,
        isCommented: false,
        shareflag: false
    };
};

export const getCommentData = (comment, media) => {
    return {
        content: comment,
        media: media ? URL.createObjectURL(media) : null,
        mediaType: media ? media.type : null,
        timestamp: new Date().toISOString(),
        likecount: 0,
        isLiked: false
    };
};
