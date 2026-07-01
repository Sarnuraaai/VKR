import { useState } from 'react'
import { api, FeedbackRequest } from '../../api/api'
import { CheckCircle } from 'lucide-react'

export default function Feedback() {
  const [form, setForm] = useState<FeedbackRequest>({
    request_type: 'article',
    subject: '',
    message: '',
    contact: '',
  })
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0]
    if (!selected) return
    if (!selected.name.endsWith('.docx')) {
      setFileError('Допустим только формат .docx')
      setFile(null)
      return
    }
    if (selected.size > 10 * 1024 * 1024) {
      setFileError('Файл не должен превышать 10 МБ')
      setFile(null)
      return
    }
    setFileError(null)
    setFile(selected)
  }

  async function handleSubmit(e: React.MouseEvent) {
    e.preventDefault()
    if (!form.subject || !form.message || !form.contact) {
      setError('Пожалуйста, заполните все поля')
      return
    }
    setLoading(true)
    setError(null)
    try {
      await api.sendFeedback(form, file || undefined)
      setSuccess(true)
    } catch {
      setError('Не удалось отправить заявку. Попробуйте позже.')
    } finally {
      setLoading(false)
    }
  }

  if (success) return (
    <main className="max-w-xl mx-auto px-4 py-16 text-center">
      <CheckCircle className="mx-auto text-green-500 mb-4" size={56} />
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Заявка отправлена!</h2>
      <p className="text-gray-500">Администратор рассмотрит её и свяжется с вами при необходимости.</p>
    </main>
  )

  return (
    <main className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Предложить материал</h1>
      <p className="text-gray-500 mb-8">
        Хотите предложить статью или организацию для размещения на сайте? Заполните форму — администратор рассмотрит заявку.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Тип заявки</label>
          <select
            name="request_type"
            value={form.request_type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="article">Предложить статью</option>
            <option value="organization">Предложить организацию</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Тема</label>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder={form.request_type === 'article' ? 'Название или идея статьи' : 'Название организации'}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder={form.request_type === 'article'
              ? 'Опишите идею статьи, укажите источники если есть'
              : 'Опишите организацию, укажите адрес, сайт, контакты'}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
          />
        </div>

        {/* Поле файла — только для заявок типа "статья" */}
        {form.request_type === 'article' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Прикрепить файл <span className="text-gray-400 font-normal">(необязательно, .docx)</span>
            </label>
            <input
              type="file"
              accept=".docx"
              onChange={handleFileChange}
              className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100 transition"
            />
            {file && (
              <p className="text-xs text-green-600 mt-1">✓ {file.name}</p>
            )}
            {fileError && (
              <p className="text-xs text-red-500 mt-1">{fileError}</p>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ваш контакт</label>
          <input
            type="text"
            name="contact"
            value={form.contact}
            onChange={handleChange}
            placeholder="Email или телефон"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-green-600 text-white font-medium py-2.5 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? 'Отправка...' : 'Отправить заявку'}
        </button>
      </div>
    </main>
  )
}