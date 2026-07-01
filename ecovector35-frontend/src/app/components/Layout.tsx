import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Search, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import logoImage from '../../assets/logo.png'
import { api, SiteSettings } from '../../api/api'

export function Layout() {
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    api.getSettings().then(setSettings).catch(() => null)
  }, [])

  // Закрываем мобильное меню при переходе на другую страницу
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/articles?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/articles', label: 'Статьи' },
    { path: '/ecolaws', label: 'Законодательство' },
    { path: '/map', label: 'Карта' },
    { path: '/feedback', label: 'Предложить материал' },
    { path: '/volunteering', label: 'Волонтёрство' },
  ]

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Логотип */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <img src={logoImage} alt="ЭкоВектор35" className="h-14 w-auto" />
              <span className="text-xl font-semibold text-gray-900 hidden sm:block">
                ЭкоВектор35
              </span>
            </Link>

            {/* Навигация — десктоп */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm transition-colors whitespace-nowrap ${
                    location.pathname === link.path
                      ? 'text-green-600 font-medium'
                      : 'text-gray-600 hover:text-green-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Поиск — десктоп */}
            <form onSubmit={handleSearch} className="hidden lg:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Поиск по статьям..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-52 pl-4 pr-10 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-green-500 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Кнопка мобильного меню */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-green-600 transition-colors"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Меню"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Мобильное меню */}
          {mobileOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-100 pt-4 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    location.pathname === link.path
                      ? 'bg-green-50 text-green-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {/* Поиск в мобильном меню */}
              <form onSubmit={handleSearch} className="px-3 pt-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Поиск по статьям..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-green-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Контент страницы */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Логотип и описание */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <img src={logoImage} alt="ЭкоВектор35" className="h-10 w-auto" />
                <span className="font-semibold text-gray-900">ЭкоВектор35</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Портал экологического просвещения Вологодской области
              </p>
            </div>

            {/* Разделы */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Разделы</h3>
              <ul className="space-y-2">
                {navLinks.map(link => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-500 hover:text-green-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Контакты из API */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Контакты</h3>
              {settings ? (
                <ul className="space-y-2 text-sm text-gray-500">
                  {settings.email && <li>Email: <a href={`mailto:${settings.email}`} className="hover:text-green-600">{settings.email}</a></li>}
                  {settings.phone && <li>Тел: <a href={`tel:${settings.phone}`} className="hover:text-green-600">{settings.phone}</a></li>}
                  {settings.address && <li>{settings.address}</li>}
                  <li className="flex gap-3 pt-1">
                    {settings.vk_url && <a href={settings.vk_url} target="_blank" rel="noopener noreferrer" className="hover:text-green-600">ВКонтакте</a>}
                    {settings.telegram_url && <a href={settings.telegram_url} target="_blank" rel="noopener noreferrer" className="hover:text-green-600">Telegram</a>}
                  </li>
                </ul>
              ) : (
                <p className="text-sm text-gray-400">Загрузка...</p>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} ЭкоВектор35. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  )
}