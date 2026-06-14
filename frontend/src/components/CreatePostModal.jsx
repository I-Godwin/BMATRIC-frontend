import { useState } from 'react'
import { X, Image, Sparkles, Loader2 } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import Button from './ui/Button'
import { Card } from './ui/Card'

export default function CreatePostModal({ isOpen, onClose, onSuccess }) {
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [aiTag, setAiTag] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB')
        return
      }
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!content.trim()) {
      toast.error('Please enter some content')
      return
    }

    setIsLoading(true)
    
    const formData = new FormData()
    formData.append('content', content)
    if (image) {
      formData.append('image', image)
    }

    try {
      const response = await axios.post('/feed/posts/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      if (response.data.auto_tag) {
        setAiTag(response.data.auto_tag)
        toast.success(`Post created! AI tagged as: ${response.data.auto_tag}`)
      } else {
        toast.success('Post created successfully!')
      }
      
      setContent('')
      setImage(null)
      setImagePreview(null)
      onSuccess()
      onClose()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create post')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <Card className="max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Create Post</h2>
            {aiTag && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                AI Tag: {aiTag}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind? (AI will auto-tag your post)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            rows="4"
            required
          />

          {/* Image Preview */}
          {imagePreview && (
            <div className="relative mt-3">
              <img
                src={imagePreview}
                alt="Preview"
                className="rounded-lg max-h-48 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImage(null)
                  setImagePreview(null)
                }}
                className="absolute top-2 right-2 p-1 bg-black/50 rounded-full hover:bg-black/70"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          )}

          {/* Image Upload Button */}
          <div className="mt-3">
            <label className="flex items-center gap-2 text-gray-600 hover:text-primary cursor-pointer">
              <Image className="w-5 h-5" />
              <span className="text-sm">Add Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* AI Info */}
          <div className="mt-4 p-3 bg-primary/5 rounded-lg flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-primary mt-0.5" />
            <p className="text-xs text-gray-600">
              AI will automatically moderate your post and tag it as Marketplace, 
              Lost & Found, Question, or General for better visibility.
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading} className="flex-1">
              Post
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}