'use client';
import { useState } from 'react';
import Header from '../../../components/Header';
import PostCard from '../../../components/PostCard';

interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  joinDate: string;
  postCount: number;
}

interface Post {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
  };
  timestamp: string;
}

interface ProfileDetailProps {
  userId: string;
}

export default function ProfileDetail({ userId }: ProfileDetailProps) {
  const users: User[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      bio: 'Product Manager passionate about building user-centered experiences. Love connecting with fellow professionals and sharing insights about product strategy and team leadership.',
      joinDate: 'March 2023',
      postCount: 24
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      bio: 'Full-stack developer specializing in React and Node.js. Always learning new technologies and contributing to open source projects. Believer in clean code and collaborative development.',
      joinDate: 'January 2023',
      postCount: 18
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@email.com',
      bio: 'Marketing strategist with 8 years of experience in digital marketing and brand development. Passionate about data-driven marketing and building strong customer relationships.',
      joinDate: 'May 2023',
      postCount: 31
    },
    {
      id: '4',
      name: 'David Kim',
      email: 'david.kim@email.com',
      bio: 'UX Designer focused on creating intuitive and accessible digital experiences. Love conducting user research and turning complex problems into simple, elegant solutions.',
      joinDate: 'February 2023',
      postCount: 15
    },
    {
      id: '5',
      name: 'Jennifer Liu',
      email: 'jennifer.liu@email.com',
      bio: 'Data scientist and machine learning engineer. Enjoy working with large datasets and building predictive models. Always excited to discuss AI trends and applications.',
      joinDate: 'April 2023',
      postCount: 22
    }
  ];

  const userPosts: { [key: string]: Post[] } = {
    '1': [
      {
        id: '1',
        content: 'Just launched my new project! Excited to share it with the community. Building something amazing takes time, but the journey is worth it. Looking forward to getting feedback from everyone here.',
        author: { id: '1', name: 'Sarah Johnson' },
        timestamp: '2 hours ago'
      },
      {
        id: '6',
        content: 'Reflecting on the importance of user feedback in product development. Every piece of feedback is a gift that helps us build better experiences. Thank you to all the users who take time to share their thoughts.',
        author: { id: '1', name: 'Sarah Johnson' },
        timestamp: '1 week ago'
      },
      {
        id: '7',
        content: 'Exciting news! Our team just received recognition for innovative product design. This achievement belongs to everyone who contributed their expertise and creativity to make it happen.',
        author: { id: '1', name: 'Sarah Johnson' },
        timestamp: '2 weeks ago'
      }
    ],
    '2': [
      {
        id: '2',
        content: 'Great networking event today! Met so many talented professionals in tech. The future of our industry looks bright with all these innovative minds coming together.',
        author: { id: '2', name: 'Michael Chen' },
        timestamp: '5 hours ago'
      },
      {
        id: '8',
        content: 'Working on a new open source library for React developers. The goal is to simplify common patterns and improve developer experience. Would love to get the community involved!',
        author: { id: '2', name: 'Michael Chen' },
        timestamp: '3 days ago'
      }
    ],
    '3': [
      {
        id: '3',
        content: 'Sharing some insights from my recent experience with remote team management. Communication is key, and the right tools make all the difference. Happy to discuss strategies that have worked for us.',
        author: { id: '3', name: 'Emily Rodriguez' },
        timestamp: '1 day ago'
      }
    ],
    '4': [
      {
        id: '4',
        content: 'Celebrating a major milestone with my team today! We have successfully delivered our biggest project yet. Grateful for all the support and collaboration from our amazing community.',
        author: { id: '4', name: 'David Kim' },
        timestamp: '2 days ago'
      }
    ],
    '5': [
      {
        id: '5',
        content: 'Attending an incredible conference on emerging technologies. The speakers are sharing fascinating insights about AI, blockchain, and the future of digital transformation.',
        author: { id: '5', name: 'Jennifer Liu' },
        timestamp: '3 days ago'
      }
    ]
  };

  const user = users.find(u => u.id === userId);
  const posts = userPosts[userId] || [];

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">User Not Found</h1>
          <p className="text-gray-600">The user you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-blue-400 to-blue-600"></div>
          
          <div className="px-6 pb-6">
            <div className="flex items-start space-x-4 -mt-16">
              <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl border-4 border-white">
                {user.name.charAt(0)}
              </div>
              
              <div className="flex-1 mt-16">
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-gray-600 mb-2">{user.email}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                  <span>Joined {user.joinDate}</span>
                  <span>{user.postCount} Posts</span>
                </div>
                
                {user.bio && (
                  <p className="text-gray-700 leading-relaxed mb-4">{user.bio}</p>
                )}
                
                <div className="flex space-x-3">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                    Connect
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer">
                    Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Posts by {user.name}</h2>
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          
          {posts.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-article-line text-gray-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-500">{user.name} hasn't shared anything yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}