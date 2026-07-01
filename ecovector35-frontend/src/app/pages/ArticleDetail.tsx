import { useParams, Link } from 'react-router-dom'
import { useCallback } from 'react'
import { api } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'
import { ArrowLeft, User, Calendar } from 'lucide-react'

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>()

  const fetcher = useCallback(
    () => api.getArticle(Number(id)),
    [id]
  )
  const { data: article, loading, error } = useFetch(fetcher)

  if (loading) return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-4">
      <div className="h-8 bg-gray-100 rounded animate-pulse w-3/4" />
      <div className="h-64 bg-gray-100 rounded animate-pulse" />
      <div className="h-4 bg-gray-100 rounded animate-pulse" />
      <div className="h-4 bg-gray-100 rounded animate-pulse w-5/6" />
    </div>
  )

  if (error) return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <p className="text-red-500">Ошибка загрузки статьи: {error}</p>
    </div>
  )

  if (!article) return null

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <Link to="/articles" className="inline-flex items-center gap-1 text-green-600 hover:underline mb-6">
        <ArrowLeft size={16} /> Назад к статьям
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 mb-4">{article.title}</h1>

      <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
        <span className="flex items-center gap-1"><User size={14} />{article.author}</span>
        <span className="flex items-center gap-1">
          <Calendar size={14} />
          {new Date(article.created_at).toLocaleDateString('ru-RU', {
            day: 'numeric', month: 'long', year: 'numeric'
          })}
        </span>
      </div>

      {/* Содержимое из CKEditor — рендерим как HTML */}
      <div
        className="ck-content prose prose-green max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

    </main>
  )
}