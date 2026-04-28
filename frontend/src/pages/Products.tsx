import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Filter } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface Category {
  id: number
  name: string
  name_en: string
}

interface Product {
  id: number
  name: string
  name_en: string
  cover_image: string
  category_name: string
  price: string
  material: string
}

export default function Products() {
  const { t, i18n } = useTranslation()
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
    fetchProducts()
    // 添加页面可见性监听
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchCategories()
        fetchProducts()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/categories`)
      if (res.data.success) {
        setCategories(res.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const fetchProducts = async (categoryId?: number) => {
    setLoading(true)
    try {
      const url = categoryId
        ? `${API_URL}/products?category_id=${categoryId}`
        : `${API_URL}/products`
      const res = await axios.get(url)
      if (res.data.success) {
        setProducts(res.data.data.list)
      }
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (categoryId: number | null) => {
    setSelectedCategory(categoryId)
    fetchProducts(categoryId || undefined)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[300px] bg-secondary-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-transparent" />
        <div className="relative h-full container-custom flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('nav.products')}</h1>
            <p className="text-lg text-white/80">{t('products.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container-custom">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <Filter className="w-5 h-5 text-primary-600" />
              <span className="font-medium">{t('products.filter')}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleCategoryChange(null)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === null
                    ? 'bg-primary-600 text-white'
                    : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                }`}
              >
                {t('products.all')}
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {i18n.language === 'zh' ? category.name : category.name_en}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Products Grid */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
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
                        className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="btn-primary text-sm w-full justify-center">
                          {t('products.viewDetail')}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm text-primary-600 font-medium">{product.category_name}</span>
                    <h3 className="font-serif font-bold text-xl mt-1 group-hover:text-primary-600 transition-colors">
                      {i18n.language === 'zh' ? product.name : product.name_en}
                    </h3>
                    {product.price && (
                      <p className="text-primary-600 font-medium mt-2">{product.price}</p>
                    )}
                    {product.material && (
                      <p className="text-secondary-500 text-sm mt-1">{product.material}</p>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {products.length === 0 && !loading && (
            <div className="text-center py-20">
              <p className="text-secondary-500 text-lg">{t('products.noProducts')}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
