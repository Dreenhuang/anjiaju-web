import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowLeft, Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

interface Product {
  id: number
  name: string
  name_en: string
  description: string
  description_en: string
  price: string
  price_en: string
  material: string
  material_en: string
  style: string
  style_en: string
  cover_image: string
  category_name: string
  category_name_en: string
  images: { id: number; image_url: string }[]
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { t, i18n } = useTranslation()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    if (id) {
      fetchProduct()
    }
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`${API_URL}/products/${id}`)
      if (res.data.success) {
        setProduct(res.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch product details:', error)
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

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary-500 text-lg mb-4">{t('products.productNotFound')}</p>
          <Link to="/products" className="btn-primary">
            {t('products.backToList')}
          </Link>
        </div>
      </div>
    )
  }

  const allImages = [product.cover_image, ...product.images.map((img) => img.image_url)].filter(
    Boolean
  )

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
            <Link to="/products" className="hover:text-primary-600">
              {t('nav.products')}
            </Link>
            <span>/</span>
            <span className="text-secondary-900">
              {i18n.language === 'zh' ? product.name : product.name_en}
            </span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-secondary-600 hover:text-primary-600 mb-8"
            >
              <ArrowLeft size={20} />
              {t('products.backToList')}
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Image Gallery */}
              <div>
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <img
                    src={allImages[currentImage] || 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800'}
                    alt={i18n.language === 'zh' ? product.name : product.name_en}
                    className="w-full h-96 object-cover"
                  />
                  {allImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImage((prev) => (prev - 1 + allImages.length) % allImages.length)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={() => setCurrentImage((prev) => (prev + 1) % allImages.length)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {allImages.length > 1 && (
                  <div className="flex gap-3">
                    {allImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImage(index)}
                        className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImage ? 'border-primary-600' : 'border-transparent'
                        }`}
                      >
                        <img src={image} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div>
                <span className="text-sm text-primary-600 font-medium">
                  {i18n.language === 'zh' ? product.category_name : product.category_name_en}
                </span>
                <h1 className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-4">
                  {i18n.language === 'zh' ? product.name : product.name_en}
                </h1>

                {product.price && (
                  <p className="text-2xl text-primary-600 font-bold mb-6">{product.price}</p>
                )}

                <div className="space-y-4 mb-8">
                  {product.material && (
                    <div>
                      <span className="text-secondary-500">{t('products.material')}: </span>
                      <span className="text-secondary-800">
                        {i18n.language === 'zh' ? product.material : product.material_en}
                      </span>
                    </div>
                  )}
                  {product.style && (
                    <div>
                      <span className="text-secondary-500">{t('products.style')}: </span>
                      <span className="text-secondary-800">
                        {i18n.language === 'zh' ? product.style : product.style_en}
                      </span>
                    </div>
                  )}
                </div>

                <div className="prose prose-secondary max-w-none mb-8">
                  <p>
                    {i18n.language === 'zh'
                      ? product.description
                      : product.description_en}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                    <Phone size={18} />
                    {t('products.consultNow')}
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <Mail size={18} />
                    {t('products.getQuote')}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
