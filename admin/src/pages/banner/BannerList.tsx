import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Switch } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { getBanners, createBanner, updateBanner, deleteBanner } from '../../services/api'

interface Banner {
  id: number
  title: string
  title_en: string
  image: string
  link: string
  sort_order: number
  status: number
}

export default function BannerList() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    setLoading(true)
    try {
      const res = await getBanners()
      if (res.success) {
        setBanners(res.data)
      }
    } catch (error) {
      message.error('获取Banner列表失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (values: any) => {
    try {
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
        sort_order: Number(values.sort_order) || 0,
      }
      if (editingBanner) {
        await updateBanner(editingBanner.id, submitData)
        message.success('更新成功')
      } else {
        await createBanner(submitData)
        message.success('创建成功')
      }
      setModalVisible(false)
      form.resetFields()
      fetchBanners()
    } catch (error) {
      message.error('操作失败')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteBanner(id)
      message.success('删除成功')
      fetchBanners()
    } catch (error) {
      message.error('删除失败')
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '图片',
      dataIndex: 'image',
      render: (image: string) => (
        <img src={image} alt="" style={{ width: 120, height: 60, objectFit: 'cover', borderRadius: 4 }} />
      ),
    },
    {
      title: '标题',
      dataIndex: 'title',
    },
    {
      title: '英文标题',
      dataIndex: 'title_en',
    },
    {
      title: '链接',
      dataIndex: 'link',
    },
    {
      title: '排序',
      dataIndex: 'sort_order',
      width: 80,
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: number) => (
        <Switch checked={status === 1} disabled />
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Banner) => (
        <span>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingBanner(record)
              form.setFieldsValue(record)
              setModalVisible(true)
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </span>
      ),
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Banner管理</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingBanner(null)
            form.resetFields()
            setModalVisible(true)
          }}
        >
          新增Banner
        </Button>
      </div>

      <Table
        dataSource={banners}
        columns={columns}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={editingBanner ? '编辑Banner' : '新增Banner'}
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={() => {
          setModalVisible(false)
          form.resetFields()
        }}
        width={600}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="title"
            label="标题"
            rules={[{ required: true, message: '请输入标题' }]}
          >
            <Input placeholder="请输入标题" />
          </Form.Item>
          <Form.Item
            name="title_en"
            label="英文标题"
          >
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item
            name="image"
            label="图片URL"
            rules={[{ required: true, message: '请输入图片URL' }]}
          >
            <Input placeholder="请输入图片URL" />
          </Form.Item>
          <Form.Item
            name="link"
            label="链接"
          >
            <Input placeholder="请输入链接" />
          </Form.Item>
          <Form.Item
            name="sort_order"
            label="排序"
            initialValue={0}
          >
            <Input type="number" placeholder="请输入排序" />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            initialValue={true}
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
