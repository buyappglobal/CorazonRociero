import React from 'react';
import { newsArticles } from '../services/mockData';
import Card from '../components/Card';
import { NewsArticle } from '../types';
import { useI18n } from '../context/i18nContext';

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => {
    const { language, t } = useI18n();
    return (
        <Card>
            <img src={article.imageUrl} alt={article.title[language]} className="w-full h-48 object-cover" />
            <div className="p-6">
                <p className="text-sm text-stone-500 mb-1">{article.date[language]}</p>
                <h3 className="text-xl font-bold text-emerald-800 mb-2">{article.title[language]}</h3>
                <p className="text-stone-600 mb-4">{article.summary[language]}</p>
                <a href="#" className="font-semibold text-emerald-700 hover:text-emerald-900">{t('readMore')} &rarr;</a>
            </div>
        </Card>
    );
}

const Noticias: React.FC = () => {
    const { t } = useI18n();
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-emerald-800 mb-2">{t('newsTitle')}</h2>
      <p className="text-lg text-stone-600 mb-8">{t('newsSubtitle')}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map(article => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

export default Noticias;