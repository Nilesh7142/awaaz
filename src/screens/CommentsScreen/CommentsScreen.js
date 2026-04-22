import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './CommentsScreen.css';

// Sample comments data
const commentsData = [
  {
    id: 1,
    username: 'rahul_sharma',
    state: 'Maharashtra',
    avatar: '👨',
    comment: 'This bill is exactly what our education system needs. The focus on digital learning will help students in rural areas access quality education.',
    likes: 234,
    time: '2h ago',
    liked: false
  },
  {
    id: 2,
    username: 'priya_patel',
    state: 'Gujarat',
    avatar: '👩',
    comment: 'While I support the initiative, I think the implementation timeline is too aggressive. We need more time to train teachers properly.',
    likes: 156,
    time: '4h ago',
    liked: false
  },
  {
    id: 3,
    username: 'amit_kumar',
    state: 'Delhi',
    avatar: '👨‍💼',
    comment: 'The budget allocation seems insufficient for such a massive undertaking. Hope they increase the funding.',
    likes: 89,
    time: '5h ago',
    liked: false
  },
  {
    id: 4,
    username: 'sneha_reddy',
    state: 'Telangana',
    avatar: '👩‍🏫',
    comment: 'As a teacher, I appreciate the focus on teacher training. This has been long overdue. Looking forward to the new curriculum.',
    likes: 312,
    time: '6h ago',
    liked: false
  },
  {
    id: 5,
    username: 'vikram_singh',
    state: 'Punjab',
    avatar: '👨‍🌾',
    comment: 'Regional language support is crucial. Glad they are including all 22 scheduled languages. This will truly democratize education.',
    likes: 178,
    time: '8h ago',
    liked: false
  }
];

const CommentsScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [comments, setComments] = useState(commentsData);
  const [newComment, setNewComment] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handleLike = (commentId) => {
    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          liked: !comment.liked,
          likes: comment.liked ? comment.likes - 1 : comment.likes + 1
        };
      }
      return comment;
    }));
  };

  const handlePost = () => {
    if (newComment.trim()) {
      setIsPosting(true);
      setTimeout(() => {
        setComments(prev => [{
          id: Date.now(),
          username: 'you',
          state: 'Your State',
          avatar: '👤',
          comment: newComment,
          likes: 0,
          time: 'Just now',
          liked: false
        }, ...prev]);
        setNewComment('');
        setIsPosting(false);
      }, 500);
    }
  };

  return (
    <div className="comments-screen">
      {/* Header */}
      <header className="comments-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h3>Comments</h3>
        <div className="comments-count">{comments.length}</div>
      </header>

      {/* Section Title */}
      <div className="comments-title">
        <h2>💬 Opinions from the public</h2>
        <p>Share your thoughts on this bill</p>
      </div>

      {/* Comment Input */}
      <div className="comment-input-section">
        <div className="comment-input-box">
          <div className="input-avatar">👤</div>
          <textarea
            placeholder="Write your thoughts..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={3}
          />
        </div>
        <button 
          className={`btn btn-primary post-btn ${!newComment.trim() ? 'disabled' : ''}`}
          onClick={handlePost}
          disabled={!newComment.trim() || isPosting}
        >
          {isPosting ? 'Posting...' : 'Post'}
        </button>
      </div>

      {/* Comments List */}
      <div className="comments-list">
        {comments.map(comment => (
          <div key={comment.id} className="comment-card">
            <div className="comment-header">
              <div className="comment-avatar">{comment.avatar}</div>
              <div className="comment-meta">
                <span className="comment-username">@{comment.username}</span>
                <span className="comment-dot">•</span>
                <span className="comment-state">{comment.state}</span>
              </div>
              <span className="comment-time">{comment.time}</span>
            </div>
            
            <p className="comment-text">{comment.comment}</p>
            
            <div className="comment-actions">
              <button 
                className={`action-btn like-btn ${comment.liked ? 'liked' : ''}`}
                onClick={() => handleLike(comment.id)}
              >
                {comment.liked ? '❤️' : '🤍'} {comment.likes}
              </button>
              <button className="action-btn">Reply</button>
              <button className="action-btn report-btn">Report</button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="load-more">
        <button className="btn btn-secondary">Load More Comments</button>
      </div>
    </div>
  );
};

export default CommentsScreen;
