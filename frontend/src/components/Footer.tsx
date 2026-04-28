import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { getSettings } from '../services/api'

interface SiteConfig {
  company_name?: string
  site_logo?: string
  contact_address?: string
  contact_phone?: string
  contact_email?: string
  work_hours?: string
  wechat?: string
  douyin?: string
  xiaohongshu?: string
  copyright?: string
  icp?: string
  admin_url?: string
}

export default function Footer() {
  const { t } = useTranslation()
  const [config, setConfig] = useState<SiteConfig>({})

  const fetchConfig = async () => {
    try {
      const settings = await getSettings()
      setConfig(settings)
    } catch (e) {
      console.error('获取配置失败:', e)
    }
  }

  useEffect(() => {
    fetchConfig()
    // 每 5 秒轮询一次，确保数据同步
    const interval = setInterval(fetchConfig, 5000)
    // 添加页面可见性监听
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchConfig()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/products', label: t('nav.products') },
    { path: '/cases', label: t('nav.cases') },
    { path: '/news', label: t('nav.news') },
    { path: '/contact', label: t('nav.contact') },
  ]

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              {config.site_logo ? (
                <img src={config.site_logo} alt="logo" className="h-12 object-contain" />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                  <span className="text-white font-serif font-bold text-2xl">安</span>
                </div>
              )}
              <div>
                <h3 className="font-serif font-bold text-lg">{config.company_name || t('footer.company')}</h3>
              </div>
            </div>
            <p className="text-secondary-400 text-sm leading-relaxed mb-6">
              {t('footer.slogan')}
            </p>
            <div className="space-y-3">
              {config.contact_address && (
                <div className="flex items-center gap-3 text-sm text-secondary-400">
                  <MapPin size={16} className="text-primary-500 shrink-0" />
                  <span>{config.contact_address}</span>
                </div>
              )}
              {config.contact_phone && (
                <div className="flex items-center gap-3 text-sm text-secondary-400">
                  <Phone size={16} className="text-primary-500 shrink-0" />
                  <span>{config.contact_phone}</span>
                </div>
              )}
              {config.contact_email && (
                <div className="flex items-center gap-3 text-sm text-secondary-400">
                  <Mail size={16} className="text-primary-500 shrink-0" />
                  <span>{config.contact_email}</span>
                </div>
              )}
              {config.work_hours && (
                <div className="flex items-center gap-3 text-sm text-secondary-400">
                  <Clock size={16} className="text-primary-500 shrink-0" />
                  <span>{config.work_hours}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-secondary-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">{t('footer.products')}</h4>
            <ul className="space-y-3">
              <li className="text-secondary-400 text-sm">{t('footer.product1')}</li>
              <li className="text-secondary-400 text-sm">{t('footer.product2')}</li>
              <li className="text-secondary-400 text-sm">{t('footer.product3')}</li>
              <li className="text-secondary-400 text-sm">{t('footer.product4')}</li>
              <li className="text-secondary-400 text-sm">{t('footer.product5')}</li>
              <li className="text-secondary-400 text-sm">{t('footer.product6')}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">{t('footer.contactUs')}</h4>
            <div className="space-y-4">
              <p className="text-secondary-400 text-sm">
                {t('footer.contactDesc')}
              </p>
              <Link
                to="/contact"
                className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                {t('hero.cta')}
              </Link>
              <div className="pt-4">
                <p className="text-secondary-500 text-xs mb-2">{t('footer.followUs')}</p>
                <div className="flex gap-3">
                  {config.wechat && (
                    <div className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer">
                      <span className="text-xs">{t('footer.wechat')}</span>
                    </div>
                  )}
                  {config.douyin && (
                    <div className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer">
                      <span className="text-xs">{t('footer.douyin')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary-500 text-sm text-center md:text-left">
              {config.copyright || `© ${new Date().getFullYear()} ${config.company_name || t('footer.company')} ${t('footer.copyright')}`}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={config.admin_url || '/admin'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-500 hover:text-primary-400 text-sm transition-colors"
              >
                {t('footer.admin')}
              </a>
              <span className="text-secondary-700">|</span>
              <p className="text-secondary-600 text-xs">
                {config.icp || t('footer.icp')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
