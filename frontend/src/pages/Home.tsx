import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Factory, Palette, Wrench, ChevronLeft, ChevronRight } from 'lucide-react'
import { getBanners, getProducts, getArticles } from '../services/api'

interface Banner {
  id: number
  title: string
  title_en: string
  image: string
  link: string
}

interface Product {
  id: number
  name: string
  name_en: string
  cover_image: string
  category_name: string
}

interface Article {
  id: number
  title: string
  title_en: string
  summary: string
  cover_image: string
  created_at: string
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const [banners, setBanners] = useState<Banner[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [articles, setArticles] = useState<Article[]>([])
  const [currentBanner, setCurrentBanner] = useState(0)

  useEffect(() => {
    fetchData()
    // 添加页面可见性监听，当页面重新可见时刷新数据
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchData()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    // 每30秒自动刷新一次数据
    const interval = setInterval(fetchData, 30000)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      clearInterval(interval)
    }
  }, [])

  const fetchData = async () => {
    try {
      const [bannersData, productsData, articlesData] = await Promise.all([
        getBanners(),
        getProducts(undefined, 1, 6),
        getArticles({ type: 'case', limit: 3 }),
      ])

      setBanners(bannersData)
      setProducts(productsData.list)
      setArticles(articlesData.list)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      // Use default data
      setBanners([
        {
          id: 1,
          title: '芯无醛·材健康·佛山源头工厂高端全屋定制家居',
          title_en: 'Eco-Friendly Healthy Materials, One-Stop Whole House Custom Furniture',
          image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920',
          link: '/products',
        },
        {
          id: 2,
          title: '专业全屋定制，打造理想家居',
          title_en: 'Professional Custom Furniture, Create Ideal Home',
          image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920',
          link: '/cases',
        },
      ])
    }
  }

  const nextBanner = () => {
    if (banners.length > 0) {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }
  }

  const prevBanner = () => {
    if (banners.length > 0) {
      setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
    }
  }

  const features = [
    {
      icon: Leaf,
      title: t('features.eco'),
      desc: t('features.ecoDesc'),
    },
    {
      icon: Factory,
      title: t('features.factory'),
      desc: t('features.factoryDesc'),
    },
    {
      icon: Palette,
      title: t('features.design'),
      desc: t('features.designDesc'),
    },
    {
      icon: Wrench,
      title: t('features.install'),
      desc: t('features.installDesc'),
    },
  ]

  return (
    <div>
      {/* Hero Section - Banner Carousel */}
      <section className="relative min-h-[max(600px,calc(100vh-128px))] overflow-hidden">
        {banners.length > 0 ? (
          banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentBanner ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${banner.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>
          ))
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-600" />
        )}

        <div className="absolute inset-0 container-custom flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6 whitespace-pre-line">
              {banners.length > 0
                ? (i18n.language === 'zh' ? banners[currentBanner]?.title : banners[currentBanner]?.title_en)
                : t('hero.slogan')
              }
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 whitespace-pre-line">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                {t('hero.cta')}
              </Link>
              <Link to="/products" className="btn-secondary text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-secondary-900">
                {t('hero.learnMore')}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Banner Navigation */}
        {banners.length > 1 && (
          <>
            <button
              onClick={prevBanner}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextBanner}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentBanner(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentBanner ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Features Section */}
      <section className="py-20 bg-primary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">{t('features.title')}</h2>
            <p className="section-subtitle">{t('features.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center card-hover"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-secondary-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">{t('products.title')}</h2>
            <p className="section-subtitle">{t('products.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/products/${product.id}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl mb-4">
                    <img
                      src={product.cover_image || 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600'}
                      alt={i18n.language === 'zh' ? product.name : product.name_en}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <span className="text-sm text-primary-600 font-medium">{product.category_name}</span>
                  <h3 className="font-serif font-bold text-xl mt-1 group-hover:text-primary-600 transition-colors">
                    {i18n.language === 'zh' ? product.name : product.name_en}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products" className="btn-secondary inline-flex items-center gap-2">
              {t('products.viewAll')}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">{t('cases.title')}</h2>
            <p className="section-subtitle">{t('cases.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/cases/${article.id}`} className="group block bg-white rounded-2xl overflow-hidden card-hover">
                  <div className="relative overflow-hidden">
                    <img
                      src={article.cover_image || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600'}
                      alt={i18n.language === 'zh' ? article.title : article.title_en}
                      className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-secondary-500 mb-2">
                      {new Date(article.created_at).toLocaleDateString()}
                    </p>
                    <h3 className="font-serif font-bold text-lg group-hover:text-primary-600 transition-colors line-clamp-2">
                      {i18n.language === 'zh' ? article.title : article.title_en}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/cases" className="btn-secondary inline-flex items-center gap-2">
              {t('cases.viewMore')}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-800">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              {t('cta.title')}
            </h2>
            <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
              {t('cta.subtitle')}
            </p>
            <Link to="/contact" className="inline-block bg-white text-primary-800 px-8 py-4 rounded-lg font-medium hover:bg-primary-50 transition-colors">
              {t('hero.cta')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
