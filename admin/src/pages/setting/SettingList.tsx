import { useEffect, useState } from 'react'
import { Form, Input, Button, Card, message, Tabs, Upload, Image } from 'antd'
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons'
import type { UploadFile } from 'antd/es/upload/interface'
import { getSettings, saveSettings } from '../../services/api'
import request from '../../utils/request'

interface Settings {
  [key: string]: string
}

export default function SettingList() {
  const [settings, setSettings] = useState<Settings>({})
  const [loading, setLoading] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [form] = Form.useForm()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await getSettings()
      if (res.success) {
        const data = res.data || {}
        setSettings(data)
        form.setFieldsValue(data)
        if (data.site_logo) {
          setFileList([{
            uid: '-1',
            name: 'logo.png',
            status: 'done',
            url: data.site_logo,
          }])
        }
      }
    } catch (error) {
      message.error('获取设置失败')
    }
  }

  const handleSubmit = async (values: Settings) => {
    setLoading(true)
    try {
      await saveSettings(values)
      message.success('保存成功')
    } catch (error) {
      message.error('保存失败')
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (options: any) => {
    const { file, onSuccess, onError } = options
    setUploadLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res: any = await request.post('/upload/logo', formData)
      if (res.success) {
        const url = res.data.url
        form.setFieldValue('site_logo', url)
        setFileList([{
          uid: String(Date.now()),
          name: file.name,
          status: 'done',
          url: url,
        }])
        onSuccess?.(res.data)
        message.success('上传成功')
      }
    } catch (error) {
      onError?.(error)
      message.error('上传失败')
    } finally {
      setUploadLoading(false)
    }
  }

  const handleRemoveLogo = () => {
    form.setFieldValue('site_logo', '')
    setFileList([])
  }

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>系统设置</h2>

      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Tabs
          items={[
            {
              key: 'basic',
              label: '基础设置',
              children: (
                <Card>
                  <Form.Item name="site_name" label="网站名称">
                    <Input placeholder="请输入网站名称" />
                  </Form.Item>
                  <Form.Item name="site_name_en" label="英文网站名称">
                    <Input placeholder="请输入英文网站名称" />
                  </Form.Item>
                  <Form.Item name="site_description" label="网站描述">
                    <Input.TextArea rows={2} placeholder="请输入网站描述" />
                  </Form.Item>
                  <Form.Item name="site_logo" label="网站Logo">
                    <div>
                      {fileList.length > 0 && fileList[0].url ? (
                        <div className="mb-4">
                          <Image
                            src={fileList[0].url}
                            alt="Logo预览"
                            style={{ maxHeight: 120, objectFit: 'contain' }}
                          />
                          <Button
                            type="link"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={handleRemoveLogo}
                            className="ml-2"
                          >
                            删除Logo
                          </Button>
                        </div>
                      ) : (
                        <div className="mb-4 p-8 border-2 border-dashed border-gray-200 rounded-lg text-center text-gray-400">
                          暂无Logo，请上传
                        </div>
                      )}
                      <Upload
                        customRequest={handleUpload}
                        fileList={fileList}
                        onChange={({ fileList }) => setFileList(fileList)}
                        accept="image/*"
                        maxCount={1}
                        showUploadList={false}
                      >
                        <Button icon={<UploadOutlined />} loading={uploadLoading}>
                          {fileList.length > 0 ? '更换Logo' : '上传Logo'}
                        </Button>
                      </Upload>
                      <p className="text-gray-400 text-sm mt-2">建议尺寸: 200x60px，支持 JPG、PNG 格式</p>
                    </div>
                  </Form.Item>
                </Card>
              ),
            },
            {
              key: 'company',
              label: '公司信息',
              children: (
                <Card>
                  <Form.Item name="company_name" label="公司名称">
                    <Input placeholder="请输入公司名称" />
                  </Form.Item>
                  <Form.Item name="company_name_en" label="英文公司名称">
                    <Input placeholder="请输入英文公司名称" />
                  </Form.Item>
                  <Form.Item name="credit_code" label="统一社会信用代码">
                    <Input placeholder="请输入统一社会信用代码" />
                  </Form.Item>
                  <Form.Item name="established_date" label="成立时间">
                    <Input placeholder="请输入成立时间，如: 2022-07-02" />
                  </Form.Item>
                  <Form.Item name="registered_capital" label="注册资本">
                    <Input placeholder="请输入注册资本" />
                  </Form.Item>
                  <Form.Item name="legal_representative" label="法定代表人">
                    <Input placeholder="请输入法定代表人" />
                  </Form.Item>
                  <Form.Item name="company_intro" label="公司简介">
                    <Input.TextArea rows={4} placeholder="请输入公司简介" />
                  </Form.Item>
                  <Form.Item name="company_intro_en" label="英文公司简介">
                    <Input.TextArea rows={4} placeholder="请输入英文公司简介" />
                  </Form.Item>
                  <Form.Item name="contact_address" label="地址">
                    <Input placeholder="请输入地址" />
                  </Form.Item>
                  <Form.Item name="contact_address_en" label="英文地址">
                    <Input placeholder="请输入英文地址" />
                  </Form.Item>
                  <Form.Item name="contact_phone" label="电话">
                    <Input placeholder="请输入电话" />
                  </Form.Item>
                  <Form.Item name="contact_mobile" label="手机/热线">
                    <Input placeholder="请输入手机/热线" />
                  </Form.Item>
                  <Form.Item name="contact_email" label="邮箱">
                    <Input placeholder="请输入邮箱" />
                  </Form.Item>
                  <Form.Item name="work_hours" label="工作时间">
                    <Input placeholder="请输入工作时间，如: 周一至周六 9:00-18:00" />
                  </Form.Item>
                  <Form.Item name="work_hours_en" label="英文工作时间">
                    <Input placeholder="请输入英文工作时间" />
                  </Form.Item>
                </Card>
              ),
            },
            {
              key: 'contact',
              label: '联系信息',
              children: (
                <Card>
                  <Form.Item name="wechat" label="微信">
                    <Input placeholder="请输入微信" />
                  </Form.Item>
                  <Form.Item name="fax" label="传真">
                    <Input placeholder="请输入传真" />
                  </Form.Item>
                  <Form.Item name="qq" label="QQ">
                    <Input placeholder="请输入QQ" />
                  </Form.Item>
                </Card>
              ),
            },
            {
              key: 'social',
              label: '社交媒体',
              children: (
                <Card>
                  <Form.Item name="wechat_official" label="微信公众号">
                    <Input placeholder="请输入微信公众号名称" />
                  </Form.Item>
                  <Form.Item name="douyin" label="抖音">
                    <Input placeholder="请输入抖音号" />
                  </Form.Item>
                  <Form.Item name="xiaohongshu" label="小红书">
                    <Input placeholder="请输入小红书账号" />
                  </Form.Item>
                  <Form.Item name="weibo" label="微博">
                    <Input placeholder="请输入微博账号" />
                  </Form.Item>
                  <Form.Item name="video_channel" label="视频号">
                    <Input placeholder="请输入视频号名称" />
                  </Form.Item>
                </Card>
              ),
            },
            {
              key: 'seo',
              label: 'SEO设置',
              children: (
                <Card>
                  <Form.Item name="seo_title" label="SEO标题">
                    <Input placeholder="请输入SEO标题" />
                  </Form.Item>
                  <Form.Item name="seo_keywords" label="SEO关键词">
                    <Input placeholder="请输入SEO关键词，用逗号分隔" />
                  </Form.Item>
                  <Form.Item name="seo_description" label="SEO描述">
                    <Input.TextArea rows={3} placeholder="请输入SEO描述" />
                  </Form.Item>
                </Card>
              ),
            },
            {
              key: 'footer',
              label: '页脚设置',
              children: (
                <Card>
                  <Form.Item name="copyright" label="版权信息">
                    <Input placeholder="请输入版权信息" />
                  </Form.Item>
                  <Form.Item name="icp" label="ICP备案号">
                    <Input placeholder="请输入ICP备案号" />
                  </Form.Item>
                </Card>
              ),
            },
          ]}
        />

        <Form.Item style={{ marginTop: 24 }}>
          <Button type="primary" htmlType="submit" loading={loading} size="large">
            保存设置
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
