import { ExternalLink, Calendar, Clock, MapPin, Phone, Mail } from 'lucide-react'
import { api, VolunteerEvent } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'

function EventCard({ event }: { event: VolunteerEvent }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-800 leading-snug">
          {event.title}
        </h2>
        {event.project && (
          <p className="text-sm text-gray-400 mt-1">{event.project}</p>
        )}
      </div>

      <p className="text-sm text-green-700 font-medium">{event.organization}</p>

      <div className="space-y-2 text-sm text-gray-500">
        <div className="flex items-start gap-2">
          <Calendar size={15} className="mt-0.5 shrink-0 text-gray-400" />
          <span>{event.dates}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={15} className="shrink-0 text-gray-400" />
          <span>{event.time}</span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin size={15} className="mt-0.5 shrink-0 text-gray-400" />
          <span>{event.location}</span>
        </div>
      </div>

      <div className="border-t pt-4 space-y-1 text-sm text-gray-500">
        <p className="font-medium text-gray-700">{event.contact_name}</p>
        <p className="text-gray-400">{event.contact_role}</p>
        <div className="flex items-center gap-2">
          <Phone size={13} className="text-gray-400" />
          <a href={`tel:${event.contact_phone}`} className="hover:text-green-600 transition">
            {event.contact_phone}
          </a>
        </div>
        {event.contact_email && (
          <div className="flex items-center gap-2">
            <Mail size={13} className="text-gray-400" />
            <a href={`mailto:${event.contact_email}`} className="hover:text-green-600 transition">
              {event.contact_email}
            </a>
          </div>
        )}
      </div>

      <a
        href={event.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center justify-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        Подробнее на добро.ру <ExternalLink size={14} />
      </a>
    </div>
  )
}

export default function Volunteering() {
  const { data: events, loading, error } = useFetch(api.getVolunteerEvents)

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Волонтёрство</h1>
      <p className="text-gray-500 mb-8">
        Экологические мероприятия и волонтёрские акции в Вологодской области.
        Присоединяйтесь — каждый вклад важен.
      </p>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-72 animate-pulse" />
          ))}
        </div>
      )}

      {error && <p className="text-red-500">Ошибка загрузки: {error}</p>}

      {events && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}

      <div className="mt-10 bg-green-50 rounded-xl p-6 text-center">
        <p className="text-gray-600 text-sm">
          Больше мероприятий на платформе добровольцев России
        </p>
        <a
          href="https://dobro.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-green-600 font-medium hover:underline"
        >
          Перейти на добро.ру <ExternalLink size={16} />
        </a>
      </div>
    </main>
  )
}