import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface SiteConfig {
  contact_address?: string
  contact_address_en?: string
  contact_phone?: string
  contact_mobile?: string
  contact_email?: string
  work_hours?: string
  work_hours_en?: string
  company_name?: string
}

export default function Contact() {
  const { t, i18n } = useTranslation()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    content: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      await axios.post(`${API_URL}/inquiries`, formData)
      setSubmitted(true)
      setFormData({ name: '', phone: '', email: '', content: '' })
    } catch (error) {
      console.error('Submit failed:', error)
      alert(t('contact.form.submitError'))
    } finally {
      setSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.address'),
      content: i18n.language === 'zh'
        ? (config.contact_address || '佛山市南海区狮山镇大涡塘工业区兴业北路自编4号B3栋之九9卡')
        : (config.contact_address_en || 'No. 9, B3 Building, Xingye North Road, Dawotang Industrial Zone, Shishan Town, Nanhai District, Foshan City'),
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      content: config.contact_phone || '0757-88888888',
      link: `tel:${config.contact_phone || '0757-88888888'}`,
    },
    {
      icon: Mail,
      title: t('contact.email'),
      content: config.contact_email || 'info@anjiaju.com',
      link: `mailto:${config.contact_email || 'info@anjiaju.com'}`,
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      content: i18n.language === 'zh'
        ? (config.work_hours || '周一至周六 8:30-18:00')
        : (config.work_hours_en || 'Mon-Sat 8:30-18:00'),
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[300px] bg-secondary-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-transparent" />
        <div className="relative h-full container-custom flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('contact.title')}</h1>
            <p className="text-lg text-white/80">{t('contact.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-serif font-bold mb-8">{t('contact.contactInfo')}</h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-secondary-900">{item.title}</h3>
                      {item.link ? (
                        <a href={item.link} className="text-secondary-600 hover:text-primary-600">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-secondary-600">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden h-64 bg-secondary-100 flex items-center justify-center">
                <div className="text-center text-secondary-500">
                  <MapPin className="w-12 h-12 mx-auto mb-2" />
                  <p>{t('contact.mapLoading')}</p>
                  <p className="text-sm mt-1">{i18n.language === 'zh' ? (config.contact_address || '佛山市南海区狮山镇大涡塘工业区') : (config.contact_address_en || 'Dawotang Industrial Zone, Shishan Town, Nanhai District, Foshan')}</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-serif font-bold mb-2">{t('contact.submitSuccess')}</h3>
                    <p className="text-secondary-600 mb-6">{t('contact.submitSuccessDesc')}</p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary">
                      {t('contact.continueInquiry')}
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-serif font-bold mb-2">{t('contact.onlineInquiry')}</h2>
                    <p className="text-secondary-600 mb-6">{t('contact.inquiryDesc')}</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          {t('contact.form.name')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                          placeholder={t('contact.form.namePlaceholder')}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          {t('contact.form.phone')} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                          placeholder={t('contact.form.phonePlaceholder')}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          {t('contact.form.email')}
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                          placeholder={t('contact.form.emailPlaceholder')}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          {t('contact.form.content')} *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={formData.content}
                          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all resize-none"
                          placeholder={t('contact.form.contentPlaceholder')}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full btn-primary flex items-center justify-center gap-2 py-4"
                      >
                        {submitting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send size={18} />
                            {t('contact.form.submit')}
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
