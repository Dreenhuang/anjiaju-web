import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Select } from 'antd'
import { EyeOutlined, DeleteOutlined } from '@ant-design/icons'
import { getInquiries, updateInquiry, deleteInquiry } from '../../services/api'

interface Inquiry {
  id: number
  name: string
  phone: string
  email: string
  content: string
  type: string
  status: number
  remark: string
  created_at: string
}

export default function InquiryList() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const res = await getInquiries({ limit: 100 })
      if (res.success) {
        setInquiries(res.data.list)
      }
    } catch (error) {
      message.error('获取咨询列表失败')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (id: number, status: number, remark?: string) => {
    try {
      await updateInquiry(id, { status, remark })
      message.success('更新成功')
      fetchInquiries()
    } catch (error) {
      message.error('更新失败')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteInquiry(id)
      message.success('删除成功')
      fetchInquiries()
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
      title: '姓名',
      dataIndex: 'name',
    },
    {
      title: '电话',
      dataIndex: 'phone',
    },
    {
      title: '类型',
      dataIndex: 'type',
      render: (type: string) => {
        const typeMap: Record<string, { label: string; color: string }> = {
          consult: { label: '咨询', color: 'blue' },
          cooperation: { label: '合作', color: 'green' },
          aftersale: { label: '售后', color: 'orange' },
        }
        const typeInfo = typeMap[type] || { label: type, color: 'default' }
        return <Tag color={typeInfo.color}>{typeInfo.label}</Tag>
      },
    },
    {
      title: '内容',
      dataIndex: 'content',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: number) => (
        <Tag color={status === 0 ? 'orange' : 'green'}>
          {status === 0 ? '待处理' : '已处理'}
        </Tag>
      ),
    },
    {
      title: '时间',
      dataIndex: 'created_at',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Inquiry) => (
        <span>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedInquiry(record)
              form.setFieldsValue(record)
              setDetailVisible(true)
            }}
          >
            查看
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
        <h2>咨询管理</h2>
      </div>

      <Table
        dataSource={inquiries}
        columns={columns}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="咨询详情"
        open={detailVisible}
        onCancel={() => {
          setDetailVisible(false)
          setSelectedInquiry(null)
        }}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>
            关闭
          </Button>,
          <Button
            key="process"
            type="primary"
            onClick={() => {
              if (selectedInquiry) {
                handleUpdateStatus(selectedInquiry.id, 1, form.getFieldValue('remark'))
                setDetailVisible(false)
              }
            }}
            disabled={selectedInquiry?.status === 1}
          >
            标记为已处理
          </Button>,
        ]}
        width={600}
      >
        {selectedInquiry && (
          <Form form={form} layout="vertical">
            <Form.Item label="姓名">
              <Input value={selectedInquiry.name} disabled />
            </Form.Item>
            <Form.Item label="电话">
              <Input value={selectedInquiry.phone} disabled />
            </Form.Item>
            <Form.Item label="邮箱">
              <Input value={selectedInquiry.email || '-'} disabled />
            </Form.Item>
            <Form.Item label="类型">
              <Input value={(() => {
                const typeMap: Record<string, string> = {
                  consult: '咨询',
                  cooperation: '合作',
                  aftersale: '售后',
                }
                return typeMap[selectedInquiry.type] || selectedInquiry.type
              })()} disabled />
            </Form.Item>
            <Form.Item label="内容">
              <Input.TextArea value={selectedInquiry.content} rows={4} disabled />
            </Form.Item>
            <Form.Item label="状态">
              <Select value={selectedInquiry.status} disabled>
                <Select.Option value={0}>待处理</Select.Option>
                <Select.Option value={1}>已处理</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="remark" label="备注">
              <Input.TextArea rows={3} placeholder="请输入备注" />
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  )
}
