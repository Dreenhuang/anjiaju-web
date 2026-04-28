import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Eye, Calendar } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface Article {
  id: number
  title: string
  title_en: string
  summary: string
  summary_en: string
  cover_image: string
  type: string
  view_count: number
  created_at: string
}

export default function News() {
  const { t, i18n } = useTranslation()
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [activeType, setActiveType] = useState('news')

  useEffect(() => {
    fetchArticles()
    // 添加页面可见性监听
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchArticles()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [activeType])

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`${API_URL}/articles?type=${activeType}&limit=12`)
      if (res.data.success) {
        setArticles(res.data.data.list)
      }
    } catch (error) {
      console.error('Failed to fetch articles:', error)
    } finally {
      setLoading(false)
    }
  }

  const types = [
    { key: 'news', label: t('news.tabs.news') },
    { key: 'knowledge', label: t('news.tabs.knowledge') },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[300px] bg-secondary-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-transparent" />
        <div className="relative h-full container-custom flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('news.title')}</h1>
            <p className="text-lg text-white/80">{t('news.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20">
        <div className="container-custom">
          {/* Type Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-3">
              {types.map((type) => (
                <button
                  key={type.key}
                  onClick={() => setActiveType(type.key)}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    activeType === type.key
                      ? 'bg-primary-600 text-white'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={`/news/${item.id}`} className="group block bg-white rounded-2xl overflow-hidden card-hover">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.cover_image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'}
                        alt={i18n.language === 'zh' ? item.title : item.title_en}
                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-secondary-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{new Date(item.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} />
                          <span>{item.view_count}</span>
                        </div>
                      </div>
                      <h3 className="font-serif font-bold text-xl group-hover:text-primary-600 transition-colors line-clamp-2">
                        {i18n.language === 'zh' ? item.title : item.title_en}
                      </h3>
                      <p className="text-secondary-600 mt-2 line-clamp-2">
                        {i18n.language === 'zh' ? item.summary : item.summary_en}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-primary-600 font-medium">
                        <span>{t('news.readMore')}</span>
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {articles.length === 0 && !loading && (
            <div className="text-center py-20">
              <p className="text-secondary-500 text-lg">{t('news.noNews')}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
