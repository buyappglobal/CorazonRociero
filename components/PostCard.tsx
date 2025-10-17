
import React from 'react';
import { SocialPost } from '../types';
import Card from './Card';

interface PostCardProps {
  post: SocialPost;
  onLike: (postId: number) => void;
}

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
    </svg>
);


const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
  return (
    <Card className="mb-6">
      <div className="p-4">
        <div className="flex items-center mb-3">
          <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full mr-4" />
          <div>
            <p className="font-bold text-stone-900">{post.author}</p>
            <p className="text-xs text-stone-500">{post.timestamp}</p>
          </div>
        </div>
        <p className="text-stone-700 mb-4 whitespace-pre-wrap">{post.text}</p>
      </div>
      {post.image && (
        <img src={post.image} alt="Post content" className="w-full h-auto max-h-96 object-cover" />
      )}
      <div className="p-4 border-t border-stone-100 flex items-center justify-start">
        <button 
          onClick={() => onLike(post.id)} 
          className="flex items-center space-x-2 text-stone-600 hover:text-red-500 transition-colors"
        >
          <HeartIcon className="w-6 h-6" />
          <span className="font-semibold">{post.likes}</span>
        </button>
      </div>
    </Card>
  );
};

export default PostCard;
