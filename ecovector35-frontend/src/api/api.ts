const BASE_URL = 'https://xn--35-dlcmxczdss9i.xn--p1ai/api'

export interface Article {
  id: number
  title: string
  excerpt: string
  cover_image: string | null
  author: string
  created_at: string
}

export interface ArticleDetail extends Article {
  content: string
  updated_at: string
}

export interface EcoLaw {
  id: number
  title: string
  number: string
  date: string
  law_type: 'federal' | 'regional'
  law_type_display: string
  url: string
  updated_at: string
}

export interface MapMarker {
  id: number
  name: string
  marker_type: 'organization' | 'recycling'
  marker_type_display: string
  address: string
  description: string
  url: string
  latitude: number
  longitude: number
}

export interface ActivityItem {
  type: 'article' | 'law'
  type_label: string
  id: number
  title: string
  excerpt: string
  date: string
  cover_image: string | null
}

export interface FeedbackRequest {
  request_type: 'article' | 'organization'
  subject: string
  message: string
  contact: string
}

export interface SiteSettings {
  email: string
  phone: string
  address: string
  vk_url: string
  telegram_url: string
}

async function get<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`)
  if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`)
  return res.json()
}

async function post<T>(endpoint: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`)
  return res.json()
}

export const api = {
  getArticles: () => get<Article[]>('/articles/'),
  getArticle: (id: number) => get<ArticleDetail>(`/articles/${id}/`),
  getLaws: () => get<EcoLaw[]>('/laws/'),
  getMapMarkers: () => get<MapMarker[]>('/map-markers/'),
  getRecentActivity: () => get<ActivityItem[]>('/recent-activity/'),
  getSettings: () => get<SiteSettings>('/settings/'),
  getVolunteerEvents: () => get<VolunteerEvent[]>('/volunteer-events/'),
  sendFeedback: (data: FeedbackRequest, file?: File) => {
    const formData = new FormData()
    formData.append('request_type', data.request_type)
    formData.append('subject', data.subject)
    formData.append('message', data.message)
    formData.append('contact', data.contact)
    if (file) formData.append('attachment', file)

    return fetch(`${BASE_URL}/feedback/`, {
      method: 'POST',
      body: formData,
    }).then(res => {
      if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`)
      return res.json()
    })
  },
}

export interface VolunteerEvent {
  id: number
  title: string
  organization: string
  project: string
  location: string
  dates: string
  time: string
  contact_name: string
  contact_role: string
  contact_phone: string
  contact_email: string
  url: string
  order: number
}