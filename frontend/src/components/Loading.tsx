import { useTranslation } from 'react-i18next'

export default function Loading() {
  const { t } = useTranslation()
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        <p className="text-secondary-600">{t('loading')}</p>
      </div>
    </div>
  )
}
