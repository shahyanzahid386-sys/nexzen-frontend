import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from '@/context/ThemeContext'
import { ToastProvider } from '@/context/ToastContext'
import { InquiryProvider } from '@/context/InquiryContext'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Services from '@/pages/Services'
import Work from '@/pages/Work'
import ProjectDetail from '@/pages/ProjectDetail'
import Journal from '@/pages/Journal'
import ArticleDetail from '@/pages/ArticleDetail'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    // reducedMotion="user": animations are skipped for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <InquiryProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="work" element={<Work />} />
                <Route path="work/:slug" element={<ProjectDetail />} />
                <Route path="journal" element={<Journal />} />
                <Route path="journal/:slug" element={<ArticleDetail />} />
                <Route path="contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </InquiryProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
