import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/auth'
import Login from './pages/Login'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import BannerList from './pages/banner/BannerList'
import CategoryList from './pages/category/CategoryList'
import ProductList from './pages/product/ProductList'
import ArticleList from './pages/article/ArticleList'
import InquiryList from './pages/inquiry/InquiryList'
import SettingList from './pages/setting/SettingList'

function App() {
  const { token } = useAuthStore()

  if (!token) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/banners" element={<BannerList />} />
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/inquiries" element={<InquiryList />} />
        <Route path="/settings" element={<SettingList />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
