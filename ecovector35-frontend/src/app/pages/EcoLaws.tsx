import { api, EcoLaw } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'
import { ExternalLink } from 'lucide-react'

function LawCard({ law }: { law: EcoLaw }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex flex-col gap-2">
      <div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          law.law_type === 'federal'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-green-100 text-green-700'
        }`}>
          {law.law_type_display}
        </span>
        <p className="text-xs text-gray-400 mt-1">
          {law.number} · {new Date(law.date).toLocaleDateString('ru-RU')}
        </p>
      </div>
      <h3 className="font-semibold text-gray-800 leading-snug">{law.title}</h3>
      <a
        href={law.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1 text-sm text-green-600 hover:underline"
      >
        Открыть документ <ExternalLink size={14} />
      </a>
    </div>
  )
}

export default function EcoLaws() {
  const { data: laws, loading, error } = useFetch(api.getLaws)

  const federal = laws?.filter(l => l.law_type === 'federal') ?? []
  const regional = laws?.filter(l => l.law_type === 'regional') ?? []

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Экозаконодательство</h1>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-36 animate-pulse" />
          ))}
        </div>
      )}

      {error && <p className="text-red-500">Ошибка загрузки: {error}</p>}

      {laws && (
        <>
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Федеральные законы</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {federal.map(law => <LawCard key={law.id} law={law} />)}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Региональные законы Вологодской области</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {regional.map(law => <LawCard key={law.id} law={law} />)}
            </div>
          </section>
        </>
      )}
    </main>
  )
}