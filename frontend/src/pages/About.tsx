import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Award, Users, Factory, Clock, CheckCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface SiteConfig {
  company_name?: string
  company_name_en?: string
  company_intro?: string
  company_intro_en?: string
  established_date?: string
  registered_capital?: string
  legal_representative?: string
  credit_code?: string
}

export default function About() {
  const { t, i18n } = useTranslation()
  const [config, setConfig] = useState<SiteConfig>({})

  useEffect(() => {
    fetchConfig()
    // 添加页面可见性监听
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchConfig()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const fetchConfig = async () => {
    try {
      const res = await axios.get(`${API_URL}/config?t=${Date.now()}`, {
        headers: { 'Cache-Control': 'no-cache' }
      })
      if (res.data.success) {
        setConfig(res.data.data)
      }
    } catch (e) {
      console.error('获取配置失败:', e)
    }
  }

  const stats = [
    { number: '3+', label: t('about.years') },
    { number: '1000+', label: t('about.customers') },
    { number: '5000+', label: t('about.projects') },
    { number: '98%', label: t('about.satisfaction') },
  ]

  const features = [
    {
      icon: Factory,
      title: t('about.features.factory'),
      desc: t('about.features.factoryDesc'),
    },
    {
      icon: Award,
      title: t('about.features.quality'),
      desc: t('about.features.qualityDesc'),
    },
    {
      icon: Users,
      title: t('about.features.team'),
      desc: t('about.features.teamDesc'),
    },
    {
      icon: Clock,
      title: t('about.features.delivery'),
      desc: t('about.features.deliveryDesc'),
    },
  ]

  const timeline = [
    { year: '2022', title: t('about.timeline.2022.title'), desc: t('about.timeline.2022.desc') },
    { year: '2023', title: t('about.timeline.2023.title'), desc: t('about.timeline.2023.desc') },
    { year: '2024', title: t('about.timeline.2024.title'), desc: t('about.timeline.2024.desc') },
    { year: '2025', title: t('about.timeline.2025.title'), desc: t('about.timeline.2025.desc') },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] bg-secondary-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-transparent" />
        <div className="relative h-full container-custom flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('nav.about')}</h1>
            <p className="text-lg text-white/80">{t('about.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary-600 font-medium">{t('about.aboutUs')}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-6 whitespace-pre-line">
                {i18n.language === 'zh'
                  ? (config.company_name || t('about.aboutTitle'))
                  : (config.company_name_en || t('about.aboutTitle'))}
              </h2>
              <div className="space-y-4 text-secondary-600 leading-relaxed">
                <p>{i18n.language === 'zh'
                  ? (config.company_intro || t('about.aboutP1'))
                  : (config.company_intro_en || t('about.aboutP1'))}</p>
                {config.established_date && (
                  <p>{t('about.established')}: {config.established_date}</p>
                )}
                {config.legal_representative && (
                  <p>{t('about.legal')}: {config.legal_representative}</p>
                )}
                {config.registered_capital && (
                  <p>{t('about.capital')}: {config.registered_capital}</p>
                )}
                {config.credit_code && (
                  <p>{t('about.credit')}: {config.credit_code}</p>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=400"
                  alt="Factory"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400"
                  alt="Products"
                  className="rounded-2xl w-full h-48 object-cover mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400"
                  alt="Showroom"
                  className="rounded-2xl w-full h-48 object-cover -mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400"
                  alt="Cases"
                  className="rounded-2xl w-full h-48 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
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
            <h2 className="section-title">{t('about.featuresTitle')}</h2>
            <p className="section-subtitle">{t('about.featuresSubtitle')}</p>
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

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">{t('about.timelineTitle')}</h2>
            <p className="section-subtitle">{t('about.timelineSubtitle')}</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-8 mb-12 last:mb-0"
              >
                <div className="w-24 flex-shrink-0 text-right">
                  <span className="text-2xl font-serif font-bold text-primary-600">{item.year}</span>
                </div>
                <div className="w-px bg-primary-200 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full" />
                </div>
                <div className="flex-1 pb-12">
                  <h3 className="font-serif font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-secondary-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">{t('about.certTitle')}</h2>
            <p className="section-subtitle">{t('about.certSubtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {(t('about.certs', { returnObjects: true }) as any).map((cert: string, index: number) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 text-center card-hover"
              >
                <CheckCircle className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <p className="font-medium text-secondary-800">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
