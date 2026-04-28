import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Globe, Phone, Home } from 'lucide-react'
import { getSettings } from '../services/api'

interface SiteConfig {
  site_logo?: string
  company_name?: string
  contact_phone?: string
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [config, setConfig] = useState<SiteConfig>({})
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fetchConfig = async () => {
    try {
      const settings = await getSettings()
      setConfig({
        site_logo: settings.site_logo,
        company_name: settings.company_name,
        contact_phone: settings.contact_phone
      })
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

  const toggleLanguage = () => {
    const newLang = i18n.language === 'zh' ? 'en' : 'zh'
    i18n.changeLanguage(newLang)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node) && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isMobileMenuOpen])

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/products', label: t('nav.products') },
    { path: '/cases', label: t('nav.cases') },
    { path: '/news', label: t('nav.news') },
    { path: '/contact', label: t('nav.contact') },
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className={`transition-all duration-500 overflow-hidden ${isScrolled ? 'h-0 opacity-0' : 'h-auto opacity-100'}`}>
        <div className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-800 text-white py-2">
          <div className="container-custom flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-white">
                <Phone size={14} className="text-primary-300" />
                <span className="font-medium text-white">{config.contact_phone || '0757-88888888'}</span>
              </span>
              <span className="hidden sm:inline text-white/70">|</span>
              <span className="hidden sm:inline text-white">{t('footer.slogan')}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 hover:text-primary-200 transition-colors"
              >
                <Globe size={14} />
                {i18n.language === 'zh' ? 'English' : '中文'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-500 ${isScrolled ? 'py-2 bg-white/95 backdrop-blur-md shadow-lg' : 'py-4 bg-secondary-900/80 backdrop-blur-md'}`}>
        <div className="container-custom relative">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              {config.site_logo ? (
                <img 
                  src={config.site_logo} 
                  alt="logo" 
                  className={`object-contain transition-all duration-500 ${isScrolled ? 'h-10' : 'h-12'}`}
                />
              ) : (
                <div className={`bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-all duration-500 ${isScrolled ? 'w-10 h-10' : 'w-12 h-12'}`}>
                  <Home size={isScrolled ? 20 : 24} className="text-white" />
                </div>
              )}
              <div className="hidden sm:block">
                <h1 className={`font-serif font-bold transition-all duration-500 ${isScrolled ? 'text-lg text-secondary-900' : 'text-xl text-white'}`}>
                  {config.company_name || t('footer.company')}
                </h1>
                <p className={`text-xs transition-all duration-500 ${isScrolled ? 'text-secondary-600' : 'text-white'}`}>
                  {t('footer.slogan')}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                    isActive(item.path)
                      ? 'text-primary-600 bg-primary-50'
                      : isScrolled
                      ? 'text-secondary-700 hover:text-primary-600 hover:bg-secondary-50'
                      : 'text-white hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary-500 rounded-full transition-all duration-300 ${
                    isActive(item.path) ? 'w-6' : 'w-0 group-hover:w-6'
                  }`} />
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleLanguage}
                className="lg:hidden flex items-center gap-1 text-sm p-2"
              >
                <Globe size={18} className={isScrolled ? 'text-secondary-700' : 'text-white'} />
              </button>
              
              {/* Phone for desktop when scrolled */}
              <a 
                href={`tel:${config.contact_phone || '0757-88888888'}`}
                className={`hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
                  isScrolled 
                    ? 'border-primary-200 text-primary-700 hover:bg-primary-50' 
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
              >
                <Phone size={16} />
                <span className="text-sm font-medium">{config.contact_phone || '0757-88888888'}</span>
              </a>

              <Link
                to="/contact"
                className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                  isScrolled
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800'
                    : 'bg-white text-primary-700 hover:bg-primary-50'
                }`}
              >
                {t('hero.cta')}
              </Link>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2.5 rounded-lg transition-colors ${
                  isScrolled ? 'hover:bg-secondary-100' : 'hover:bg-white/10'
                }`}
              >
                {isMobileMenuOpen ? (
                  <X className={isScrolled ? 'text-secondary-700' : 'text-white'} size={24} />
                ) : (
                  <Menu className={isScrolled ? 'text-secondary-700' : 'text-white'} size={24} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div ref={mobileMenuRef} className={`lg:hidden fixed inset-0 top-0 z-40 transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <div className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                    <Home size={20} className="text-white" />
                  </div>
                  <span className="font-serif font-bold text-lg text-secondary-900">
                    {config.company_name || t('footer.company')}
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
                >
                  <X size={20} className="text-secondary-500" />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map((item, index) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-primary-50 text-primary-600 font-semibold'
                        : 'text-secondary-700 hover:bg-secondary-50'
                    }`}
                    style={{ 
                      animationDelay: `${index * 50}ms`,
                      animation: isMobileMenuOpen ? 'slideInRight 0.3s ease forwards' : 'none'
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-secondary-100">
                <a 
                  href={`tel:${config.contact_phone || '0757-88888888'}`}
                  className="flex items-center gap-3 px-4 py-3 text-secondary-600"
                >
                  <Phone size={18} className="text-primary-500" />
                  <span>{config.contact_phone || '0757-88888888'}</span>
                </a>
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  {t('hero.cta')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  )
}
