import { useEffect, useState } from 'react'
import { Row, Col, Card, Statistic, Table, Tag } from 'antd'
import {
  ShoppingOutlined,
  FileTextOutlined,
  MessageOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import { getDashboard } from '../services/api'

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    articles: 0,
    pendingInquiries: 0,
    totalViews: 0,
  })
  const [recentInquiries, setRecentInquiries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const res = await getDashboard()
      if (res.success) {
        setStats(res.data.stats)
        setRecentInquiries(res.data.recentInquiries)
      }
    } catch (error) {
      console.error('获取仪表盘数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const inquiryColumns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '电话',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: number) => (
        <Tag color={status === 0 ? 'orange' : 'green'}>
          {status === 0 ? '待处理' : '已处理'}
        </Tag>
      ),
    },
    {
      title: '时间',
      dataIndex: 'created_at',
      key: 'created_at',
    },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>仪表盘</h2>
      
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="产品数量"
              value={stats.products}
              prefix={<ShoppingOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="文章数量"
              value={stats.articles}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="待处理咨询"
              value={stats.pendingInquiries}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总浏览量"
              value={stats.totalViews}
              prefix={<EyeOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card title="最近咨询" style={{ marginTop: 24 }} loading={loading}>
        <Table
          dataSource={recentInquiries}
          columns={inquiryColumns}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  )
}
