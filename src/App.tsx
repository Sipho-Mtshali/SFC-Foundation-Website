import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Programmes from './pages/Programmes'
import ProgrammeDetail from './pages/ProgrammeDetail'
import Impact from './pages/Impact'
import Reports from './pages/Reports'
import GetInvolved from './pages/GetInvolved'
import Partnerships from './pages/Partnerships'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="programmes/:slug" element={<ProgrammeDetail />} />
          <Route path="impact" element={<Impact />} />
          <Route path="reports" element={<Reports />} />
          <Route path="get-involved" element={<GetInvolved />} />
          <Route path="partnerships" element={<Partnerships />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsArticle />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}