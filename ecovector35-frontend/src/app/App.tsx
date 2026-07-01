import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import EcoLaws from './pages/EcoLaws'
import Map from './pages/Map'
import Feedback from './pages/Feedback'
import Volunteering from './pages/Volunteering'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="articles" element={<Articles />} />
          <Route path="articles/:id" element={<ArticleDetail />} />
          <Route path="ecolaws" element={<EcoLaws />} />
          <Route path="map" element={<Map />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="volunteering" element={<Volunteering />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}