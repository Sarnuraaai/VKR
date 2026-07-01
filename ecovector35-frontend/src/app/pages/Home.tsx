import { Link } from 'react-router-dom'
import { api, ActivityItem } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'
import { Calendar, FileText, ExternalLink } from 'lucide-react'

function ActivityCard({ item }: { item: ActivityItem }) {
  const to = item.type === 'article' ? `/articles/${item.id}` : `/ecolaws`
  const date = new Date(item.date).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <Link to={to} className="block bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden group">
      {item.cover_image && (
        <img
          src={item.cover_image}
          alt={item.title}
          className="w-full h-40 object-cover group-hover:opacity-90 transition"
        />
      )}
      <div className="p-4">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          item.type === 'article'
            ? 'bg-green-100 text-green-700'
            : 'bg-blue-100 text-blue-700'
        }`}>
          {item.type_label}
        </span>
        <h3 className="mt-2 font-semibold text-gray-800 line-clamp-2 group-hover:text-green-600 transition">
          {item.title}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{item.excerpt}</p>
        <p className="mt-2 text-xs text-gray-400 flex items-center gap-1">
          <Calendar size={12} /> {date}
        </p>
      </div>
    </Link>
  )
}

export default function Home() {
  const { data: activity, loading, error } = useFetch(api.getRecentActivity)

  return (
    <main>
      {/* Hero */}
      <section className="bg-green-700 text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">ЭкоВектор35</h1>
        <p className="text-lg text-green-100 max-w-2xl mx-auto">
          Портал экологического просвещения Вологодской области
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/articles" className="bg-white text-green-700 font-medium px-6 py-2 rounded-lg hover:bg-green-50 transition">
            Читать статьи
          </Link>
          <Link to="/map" className="border border-white text-white font-medium px-6 py-2 rounded-lg hover:bg-green-600 transition">
            Карта организаций
          </Link>
        </div>
      </section>

      {/* Последние обновления */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <FileText className="text-green-600" size={24} />
          Последние обновления
        </h2>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-xl h-52 animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <p className="text-red-500">Не удалось загрузить данные: {error}</p>
        )}

        {activity && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activity.map((item, i) => (
              <ActivityCard key={i} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Разделы сайта */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Разделы сайта</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { to: '/articles', label: 'Статьи', desc: 'Материалы об экологии региона' },
              { to: '/ecolaws', label: 'Экозаконодательство', desc: 'Федеральные и региональные законы' },
              { to: '/map', label: 'Карта', desc: 'Организации и пункты сбора вторсырья' },
            ].map(({ to, label, desc }) => (
              <Link key={to} to={to} className="bg-white rounded-xl p-6 shadow hover:shadow-md transition group">
                <h3 className="font-semibold text-gray-800 group-hover:text-green-600 transition">{label}</h3>
                <p className="mt-1 text-sm text-gray-500">{desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-green-600 text-sm">
                  Перейти <ExternalLink size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}