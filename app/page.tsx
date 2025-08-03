'use client';
import { useState } from 'react';
import Header from '../components/Header';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';

interface Post {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
  };
  timestamp: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      content: 'Just launched my new project! Excited to share it with the community. Building something amazing takes time, but the journey is worth it. Looking forward to getting feedback from everyone here.',
      author: { id: '1', name: 'Sarah Johnson' },
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      content: 'Great networking event today! Met so many talented professionals in tech. The future of our industry looks bright with all these innovative minds coming together.',
      author: { id: '2', name: 'Michael Chen' },
      timestamp: '5 hours ago'
    },
    {
      id: '3',
      content: 'Sharing some insights from my recent experience with remote team management. Communication is key, and the right tools make all the difference. Happy to discuss strategies that have worked for us.',
      author: { id: '3', name: 'Emily Rodriguez' },
      timestamp: '1 day ago'
    },
    {
      id: '4',
      content: 'Celebrating a major milestone with my team today! We have successfully delivered our biggest project yet. Grateful for all the support and collaboration from our amazing community.',
      author: { id: '4', name: 'David Kim' },
      timestamp: '2 days ago'
    },
    {
      id: '5',
      content: 'Attending an incredible conference on emerging technologies. The speakers are sharing fascinating insights about AI, blockchain, and the future of digital transformation.',
      author: { id: '5', name: 'Jennifer Liu' },
      timestamp: '3 days ago'
    }
  ]);

  const handlePostCreate = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      content,
      author: { id: '1', name: 'John Doe' },
      timestamp: 'Just now'
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to LinkCommunity</h1>
          <p className="text-gray-600">Connect, share, and grow with professionals in your network</p>
        </div>

        <CreatePost onPostCreate={handlePostCreate} />

        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-article-line text-gray-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-500">Be the first to share something with the community!</p>
          </div>
        )}
      </div>
    </div>
  );
}