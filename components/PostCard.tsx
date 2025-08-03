'use client';

interface Post {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
  };
  timestamp: string;
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4 hover:shadow-md transition-shadow">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
          {post.author.name.charAt(0)}
        </div>
        <div className="ml-3">
          <h3 className="font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
            {post.author.name}
          </h3>
          <p className="text-gray-500 text-sm">{post.timestamp}</p>
        </div>
      </div>
      
      <p className="text-gray-800 leading-relaxed">{post.content}</p>
      
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center space-x-6">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer">
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-heart-line"></i>
          </div>
          <span className="text-sm">Like</span>
        </button>
        
        <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer">
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-message-line"></i>
          </div>
          <span className="text-sm">Comment</span>
        </button>
        
        <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer">
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-share-line"></i>
          </div>
          <span className="text-sm">Share</span>
        </button>
      </div>
    </div>
  );
}