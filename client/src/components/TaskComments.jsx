import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { DarkModeContext } from '../context/DarkModeContext';
import { AuthContext } from '../context/AuthContext';
import { API_BASE } from '../config/api';

export default function TaskComments({ taskId, getConfig }) {
  const { isDarkMode } = useContext(DarkModeContext);
  const { user, token } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (taskId && token) {
      fetchComments();
    }
  }, [taskId, token]);

  const fetchComments = async () => {
    try {
      const response = await axios.get(`${API_BASE}/tasks/${taskId}/comments`, getConfig());
      setComments(response.data);
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error('Error fetching comments:', error);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${API_BASE}/tasks/${taskId}/comments`,
        { text: newComment },
        getConfig()
      );
      setComments([response.data.comment, ...comments]);
      setNewComment('');
      toast.success('✅ Comment added!');
    } catch (error) {
      toast.error('Failed to add comment');
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`${API_BASE}/comments/${commentId}`, getConfig());
      setComments(comments.filter(c => c._id !== commentId));
      toast.success('✅ Comment deleted!');
    } catch (error) {
      toast.error('Failed to delete comment');
      console.error('Error deleting comment:', error);
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editText.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    try {
      const response = await axios.put(
        `${API_BASE}/comments/${commentId}`,
        { text: editText },
        getConfig()
      );
      setComments(comments.map(c => c._id === commentId ? response.data.comment : c));
      setEditingId(null);
      setEditText('');
      toast.success('✅ Comment updated!');
    } catch (error) {
      toast.error('Failed to update comment');
      console.error('Error updating comment:', error);
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className={`mt-6 p-4 rounded-lg ${
      isDarkMode ? 'bg-gray-700' : 'bg-gray-100'
    }`}>
      <h3 className="text-lg font-semibold mb-4">💬 Comments ({comments.length})</h3>

      {/* Add Comment Form */}
      <form onSubmit={handleAddComment} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className={`flex-1 px-3 py-2 rounded-lg border-2 focus:outline-none transition ${
              isDarkMode
                ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-400'
            }`}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              isDarkMode
                ? 'bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-600'
                : 'bg-blue-500 hover:bg-blue-600 text-white disabled:bg-gray-400'
            }`}
          >
            {loading ? 'Adding...' : 'Add'}
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {comments.length === 0 ? (
          <p className={`text-center py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment._id}
              className={`p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-600' : 'bg-white'
              }`}
            >
              {editingId === comment._id ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className={`flex-1 px-2 py-1 rounded border-2 focus:outline-none ${
                      isDarkMode
                        ? 'bg-gray-500 border-gray-400 text-white focus:border-blue-400'
                        : 'bg-gray-100 border-gray-300 text-gray-900 focus:border-blue-400'
                    }`}
                  />
                  <button
                    onClick={() => handleUpdateComment(comment._id)}
                    className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-blue-300' : 'text-blue-600'}`}>
                        {comment.userId?.username || 'Unknown'}
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {formatTime(comment.createdAt)}
                      </p>
                    </div>
                    {user && comment.userId?._id === user.id && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingId(comment._id);
                            setEditText(comment.text);
                          }}
                          className="text-xs px-2 py-1 bg-yellow-500 text-black rounded hover:bg-yellow-600"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                  <p className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>
                    {comment.text}
                  </p>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
