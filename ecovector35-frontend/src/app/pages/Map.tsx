import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { api, MapMarker } from '../../api/api'
import { useFetch } from '../../hooks/useFetch'
import { ExternalLink } from 'lucide-react'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Иконки разных цветов для двух типов точек
const recyclingIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const orgIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Компонент для центрирования карты при смене фильтра
function MapBounds({ markers }: { markers: MapMarker[] }) {
  const map = useMap()
  useEffect(() => {
    if (markers.length > 0) {
      const bounds = L.latLngBounds(markers.map(m => [Number(m.latitude), Number(m.longitude)]))
      map.fitBounds(bounds, { padding: [40, 40] })
    }
  }, [markers, map])
  return null
}

type Filter = 'all' | 'recycling' | 'organization'

export default function Map() {
  const { data: markers, loading, error } = useFetch(api.getMapMarkers)
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = markers?.filter(m =>
    filter === 'all' ? true : m.marker_type === filter
  ) ?? []

  const VOLOGDA_CENTER: [number, number] = [59.2181, 39.8886]

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Карта Вологды</h1>
      <p className="text-gray-500 mb-6">
        Экологические организации и пункты сбора вторсырья в городе Вологда
      </p>

      {/* Фильтры */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { value: 'all', label: 'Все точки' },
          { value: 'recycling', label: '🟢 Пункты сбора вторсырья' },
          { value: 'organization', label: '🔵 Организации' },
        ].map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value as Filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === value
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}

        {markers && (
          <span className="ml-auto text-sm text-gray-400 self-center">
            Показано: {filtered.length} из {markers.length}
          </span>
        )}
      </div>

      {/* Карта */}
      {loading && (
        <div className="h-[560px] bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 animate-pulse">
          Загрузка карты...
        </div>
      )}

      {error && (
        <p className="text-red-500">Ошибка загрузки данных: {error}</p>
      )}

      {markers && (
        <div className="rounded-xl overflow-hidden shadow-md h-[560px]">
          <MapContainer
            center={VOLOGDA_CENTER}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapBounds markers={filtered} />
            {filtered.map(marker => (
              <Marker
                key={marker.id}
                position={[Number(marker.latitude), Number(marker.longitude)]}
                icon={marker.marker_type === 'recycling' ? recyclingIcon : orgIcon}
              >
                <Popup minWidth={200}>
                  <div className="text-sm">
                    <p className="font-semibold text-gray-800 mb-1">{marker.name}</p>
                    <p className="text-gray-500 text-xs mb-1">{marker.address}</p>
                    {marker.description && (
                      <p className="text-gray-600 text-xs mb-1">{marker.description}</p>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      marker.marker_type === 'recycling'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {marker.marker_type_display}
                    </span>
                    {marker.url && (
                      <div className="mt-2">
                        <a
                          href={marker.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-green-600 hover:underline text-xs"
                        >
                          Перейти на сайт <ExternalLink size={10} />
                        </a>
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}

      {/* Легенда */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block" /> Пункт сбора вторсырья
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" /> Экологическая организация
        </span>
      </div>
    </main>
  )
}