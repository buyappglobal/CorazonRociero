import React, { useState, useRef } from 'react';
import { SocialPost } from '../types';
import Card from './Card';
import { useI18n } from '../context/i18nContext';

interface PostFormProps {
  onAddPost: (post: Omit<SocialPost, 'id' | 'likes' | 'timestamp' | 'avatar'>) => void;
}

const PhotoIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useI18n();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;

    onAddPost({
      author: t('postFormAuthor'), // Placeholder for actual user
      text: text,
      image: image,
    });

    setText('');
    setImage(undefined);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="mb-6 p-4">
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('postFormPlaceholder')}
          className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition resize-none"
          rows={3}
        />
        {image && (
          <div className="mt-4">
            <img src={image} alt="Preview" className="max-h-40 rounded-lg" />
          </div>
        )}
        <div className="mt-4 flex justify-between items-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            ref={fileInputRef}
            className="hidden"
            id="imageUpload"
          />
          <label htmlFor="imageUpload" className="cursor-pointer text-stone-500 hover:text-emerald-600">
            <PhotoIcon className="w-8 h-8"/>
          </label>
          <button
            type="submit"
            className="px-6 py-2 bg-emerald-700 text-white font-semibold rounded-full hover:bg-emerald-800 transition-colors disabled:bg-stone-300"
            disabled={!text.trim()}
          >
            {t('postFormButton')}
          </button>
        </div>
      </form>
    </Card>
  );
};

export default PostForm;