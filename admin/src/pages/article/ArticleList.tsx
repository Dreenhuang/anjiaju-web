import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Select, message, Popconfirm, Switch, Tag } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { getArticles, createArticle, updateArticle, deleteArticle } from '../../services/api'

interface Article {
  id: number
  title: string
  title_en: string
  type: string
  category: string
  is_top: number
  status: number
  view_count: number
  created_at: string
}

export default function ArticleList() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const res = await getArticles({ limit: 100 })
      if (res.success) {
        setArticles(res.data.list)
      }
    } catch (error) {
      message.error('获取文章列表失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (values: any) => {
    try {
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
        is_top: values.is_top ? 1 : 0,
      }
      if (editingArticle) {
        await updateArticle(editingArticle.id, submitData)
        message.success('更新成功')
      } else {
        await createArticle(submitData)
        message.success('创建成功')
      }
      setModalVisible(false)
      form.resetFields()
      fetchArticles()
    } catch (error) {
      message.error('操作失败')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteArticle(id)
      message.success('删除成功')
      fetchArticles()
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
      title: '标题',
      dataIndex: 'title',
      ellipsis: true,
    },
    {
      title: '类型',
      dataIndex: 'type',
      render: (type: string) => {
        const typeMap: Record<string, { label: string; color: string }> = {
          news: { label: '新闻', color: 'blue' },
          case: { label: '案例', color: 'green' },
          knowledge: { label: '知识', color: 'orange' },
        }
        const typeInfo = typeMap[type] || { label: type, color: 'default' }
        return <Tag color={typeInfo.color}>{typeInfo.label}</Tag>
      },
    },
    {
      title: '置顶',
      dataIndex: 'is_top',
      render: (is_top: number) => (
        <Switch checked={is_top === 1} disabled />
      ),
    },
    {
      title: '浏览量',
      dataIndex: 'view_count',
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: number) => (
        <Switch checked={status === 1} disabled />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Article) => (
        <span>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingArticle(record)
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
        <h2>文章管理</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingArticle(null)
            form.resetFields()
            setModalVisible(true)
          }}
        >
          新增文章
        </Button>
      </div>

      <Table
        dataSource={articles}
        columns={columns}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={editingArticle ? '编辑文章' : '新增文章'}
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={() => {
          setModalVisible(false)
          form.resetFields()
        }}
        width={700}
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
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select placeholder="请选择类型">
              <Select.Option value="news">新闻</Select.Option>
              <Select.Option value="case">案例</Select.Option>
              <Select.Option value="knowledge">知识</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="category"
            label="分类"
          >
            <Input placeholder="请输入分类" />
          </Form.Item>
          <Form.Item
            name="summary"
            label="摘要"
          >
            <Input.TextArea rows={2} placeholder="请输入摘要" />
          </Form.Item>
          <Form.Item
            name="content"
            label="内容"
          >
            <Input.TextArea rows={6} placeholder="请输入内容（支持HTML）" />
          </Form.Item>
          <Form.Item
            name="cover_image"
            label="封面图片URL"
          >
            <Input placeholder="请输入封面图片URL" />
          </Form.Item>
          <Form.Item
            name="is_top"
            label="置顶"
            initialValue={false}
            valuePropName="checked"
          >
            <Switch />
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
