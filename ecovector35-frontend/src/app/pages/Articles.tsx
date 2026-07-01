import { Link } from 'react-router-dom'
import { api } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'
import { User, Calendar } from 'lucide-react'

export default function Articles() {
  const { data: articles, loading, error } = useFetch(api.getArticles)

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Статьи</h1>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-64 animate-pulse" />
          ))}
        </div>
      )}

      {error && <p className="text-red-500">Ошибка загрузки: {error}</p>}

      {articles && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <Link
              key={article.id}
              to={`/articles/${article.id}`}
              className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden group"
            >
              {article.cover_image ? (
                <img
                  src={article.cover_image}
                  alt={article.title}
                  className="w-full h-44 object-cover group-hover:opacity-90 transition"
                />
              ) : (
                <div className="w-full h-44 bg-green-50 flex items-center justify-center text-green-200">
                  <span className="text-5xl">🌿</span>
                </div>
              )}
              <div className="p-4">
                <h2 className="font-semibold text-gray-800 group-hover:text-green-600 transition line-clamp-2">
                  {article.title}
                </h2>
                <p className="mt-1 text-sm text-gray-500 line-clamp-3">{article.excerpt}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><User size={12} />{article.author}</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(article.created_at).toLocaleDateString('ru-RU')}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}