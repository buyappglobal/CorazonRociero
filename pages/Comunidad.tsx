import React, { useState } from 'react';
import { initialPosts } from '../services/mockData';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import { SocialPost } from '../types';
import { useI18n } from '../context/i18nContext';

const Comunidad: React.FC = () => {
  const [posts, setPosts] = useState<SocialPost[]>(initialPosts);
  const { t } = useI18n();

  const handleAddPost = (newPostData: Omit<SocialPost, 'id' | 'likes' | 'timestamp' | 'avatar'>) => {
    const newPost: SocialPost = {
      id: Date.now(),
      ...newPostData,
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a', // Static avatar for new posts
      likes: 0,
      timestamp: t('timestampNow'),
    };
    setPosts([newPost, ...posts]);
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    ));
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-emerald-800 mb-2 text-center">{t('communityTitle')}</h2>
      <p className="text-lg text-stone-600 mb-6 text-center">{t('communitySubtitle')}</p>

      <PostForm onAddPost={handleAddPost} />

      <div>
        {posts.map(post => (
          <PostCard key={post.id} post={post} onLike={handleLike} />
        ))}
      </div>
    </div>
  );
};

export default Comunidad;