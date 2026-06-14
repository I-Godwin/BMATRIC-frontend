import { useState } from 'react'
import { Heart, MessageCircle, Trash2, Share2, MoreVertical } from 'lucide-react'
import { formatDate } from '../lib/utils'
import { useAuthStore } from '../store/authStore'
import axios from '../lib/axios'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import Button from './ui/Button'
import Avatar from './ui/Avatar'
import Badge from './ui/Badge'

export default function PostCard({ post, onDelete }) {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [isLiking, setIsLiking] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [isCommenting, setIsCommenting] = useState(false)

  const handleLike = async () => {
    setIsLiking(true)
    try {
      await axios.post(`/feed/posts/${post.id}/like/`)
      queryClient.invalidateQueries(['feed'])
    } catch (error) {
      toast.error('Failed to like post')
    } finally {
      setIsLiking(false)
    }
  }

  const handleComment = async () => {
    if (!comment.trim()) return
    setIsCommenting(true)
    try {
      await axios.post(`/feed/posts/${post.id}/comment/`, { content: comment })
      setComment('')
      queryClient.invalidateQueries(['feed'])
      toast.success('Comment added')
    } catch (error) {
      toast.error('Failed to add comment')
    } finally {
      setIsCommenting(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`/feed/posts/${post.id}/`)
        toast.success('Post deleted')
        if (onDelete) onDelete()
        queryClient.invalidateQueries(['feed'])
      } catch (error) {
        toast.error('Failed to delete post')
      }
    }
  }

  const isLiked = post.likes?.includes(user?.id)
  const isOwner = post.user?.id === user?.id

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* Post Header */}
      <div className="p-4 border-b">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar src={post.user?.avatar} size="default" />
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">
                  {post.user?.first_name} {post.user?.last_name}
                </p>
                {post.user?.is_verified_student && (
                  <Badge variant="success" className="text-xs">
                    ✓ Verified
                  </Badge>
                )}
                {post.auto_tag && (
                  <Badge variant="outline" className="text-xs">
                    #{post.auto_tag}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-gray-500">{formatDate(post.created_at)}</p>
            </div>
          </div>
          {isOwner && (
            <button
              onClick={handleDelete}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
            </button>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className="p-4">
        <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="Post image"
            className="mt-3 rounded-lg max-h-96 w-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      {/* Post Actions */}
      <div className="px-4 pb-3 flex items-center gap-4 border-t pt-3">
        <button
          onClick={handleLike}
          disabled={isLiking}
          className={`flex items-center gap-1 text-sm transition-colors ${
            isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          <span>{post.likes_count || post.likes?.length || 0}</span>
        </button>
        
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{post.comments_count || post.comments?.length || 0}</span>
        </button>
        
        <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary transition-colors">
          <Share2 className="w-5 h-5" />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 pb-4 border-t pt-3">
          {/* Comment Input */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button
              size="sm"
              onClick={handleComment}
              disabled={!comment.trim() || isCommenting}
            >
              Post
            </Button>
          </div>
          
          {/* Comments List */}
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {post.comments?.map((comment) => (
              <div key={comment.id} className="flex gap-2">
                <Avatar src={comment.user?.avatar} size="sm" />
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-2">
                    <p className="text-xs font-semibold">
                      {comment.user?.first_name} {comment.user?.last_name}
                    </p>
                    <p className="text-sm">{comment.content}</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(comment.created_at)}
                  </p>
                </div>
              </div>
            ))}
            {(!post.comments || post.comments.length === 0) && (
              <p className="text-center text-gray-400 text-sm">No comments yet</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}