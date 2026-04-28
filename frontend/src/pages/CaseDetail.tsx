import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowLeft, Eye, Calendar, Share2 } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface Article {
  id: number
  title: string
  title_en: string
  content: string
  content_en: string
  cover_image: string
  view_count: number
  created_at: string
}

export default function CaseDetail() {
  const { id } = useParams<{ id: string }>()
  const { t, i18n } = useTranslation()
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchArticle()
    }
  }, [id])

  const fetchArticle = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`${API_URL}/articles/${id}`)
      if (res.data.success) {
        setArticle(res.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch case details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary-500 text-lg mb-4">{t('cases.caseNotFound')}</p>
          <Link to="/cases" className="btn-primary">
            {t('cases.backToList')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Breadcrumb */}
      <section className="bg-secondary-50 py-8">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-sm text-secondary-600">
            <Link to="/" className="hover:text-primary-600">
              {t('nav.home')}
            </Link>
            <span>/</span>
            <Link to="/cases" className="hover:text-primary-600">
              {t('nav.cases')}
            </Link>
            <span>/</span>
            <span className="text-secondary-900">
              {i18n.language === 'zh' ? article.title : article.title_en}
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/cases"
              className="inline-flex items-center gap-2 text-secondary-600 hover:text-primary-600 mb-8"
            >
              <ArrowLeft size={20} />
              {t('cases.backToList')}
            </Link>

            {/* Article Header */}
            <div className="max-w-4xl mx-auto mb-8">
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                {i18n.language === 'zh' ? article.title : article.title_en}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-secondary-500">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(article.created_at).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={16} />
                  <span>{article.view_count} {t('cases.views')}</span>
                </div>
                <button className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                  <Share2 size={16} />
                  <span>{t('cases.share')}</span>
                </button>
              </div>
            </div>

            {/* Cover Image */}
            {article.cover_image && (
              <div className="max-w-4xl mx-auto mb-12">
                <img
                  src={article.cover_image}
                  alt={i18n.language === 'zh' ? article.title : article.title_en}
                  className="w-full h-96 object-cover rounded-2xl"
                />
              </div>
            )}

            {/* Article Body */}
            <div className="max-w-4xl mx-auto">
              <div
                className="prose prose-lg prose-secondary max-w-none"
                dangerouslySetInnerHTML={{
                  __html: i18n.language === 'zh' ? article.content : article.content_en,
                }}
              />
            </div>

            {/* CTA */}
            <div className="max-w-4xl mx-auto mt-16 p-8 bg-primary-50 rounded-2xl text-center">
              <h3 className="text-2xl font-serif font-bold mb-4">
                {t('cases.ctaTitle')}
              </h3>
              <p className="text-secondary-600 mb-6">
                {t('cases.ctaDesc')}
              </p>
              <Link to="/contact" className="btn-primary">
                {t('products.consultNow')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
