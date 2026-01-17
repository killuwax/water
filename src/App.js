/** @format */

import React, { useState } from 'react'
import {
  Card,
  Row,
  Col,
  List,
  Avatar,
  Tag,
  Progress,
  Button,
  Select,
  Form,
  InputNumber,
  Divider,
  Timeline,
  Tabs,
  Table,
  Statistic,
  Descriptions,
  Badge,
  Space,
  Modal,
  Input,
  Upload,
  message,
  Dropdown,
  Menu,
  Switch,
  Tree,
  DatePicker,
  Tooltip,
  Popconfirm,
} from 'antd'
import {
  WifiOutlined,
  PlayCircleOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  PlusOutlined,
  VideoCameraOutlined,
  BarChartOutlined,
  SettingOutlined,
  FileTextOutlined,
  DashboardOutlined,
  ExperimentOutlined,
  MonitorOutlined,
  ApartmentOutlined,
  FundOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ToolOutlined,
  HistoryOutlined,
  EditOutlined,
  DeleteOutlined,
  PlayCircleFilled,
  EyeOutlined,
  PoweroffOutlined,
  ScheduleOutlined,
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'

const { Option } = Select
const { TabPane } = Tabs
const { RangePicker } = DatePicker
const { TextArea } = Input

// 模拟数据
const kpiData = [
  { title: '在线设备数', value: 8, icon: <WifiOutlined />, color: '#52c41a' },
  {
    title: '进行中测试',
    value: 3,
    icon: <PlayCircleOutlined />,
    color: '#1890ff',
  },
  {
    title: '今日完成测试',
    value: 15,
    icon: <CheckCircleOutlined />,
    color: '#722ed1',
  },
  { title: '系统告警', value: 1, icon: <WarningOutlined />, color: '#faad14' },
  { title: '指令执行', value: 12, icon: <CloudOutlined />, color: '#fa541c' },
  {
    title: '治具状态',
    value: '正常',
    icon: <ToolOutlined />,
    color: '#13c2c2',
  },
]

const deviceList = [
  {
    id: 'DEV-001',
    status: 'online',
    task: '温升测试-第3阶段',
    temp: 25.3,
    type: '测试机',
  },
  {
    id: 'DEV-002',
    status: 'online',
    task: '暂无任务',
    temp: 22.1,
    type: '测试机',
  },
  {
    id: 'DEV-003',
    status: 'busy',
    task: '老化测试-8小时',
    temp: 45.6,
    type: '老化箱',
  },
  {
    id: 'DEV-004',
    status: 'offline',
    task: '离线',
    temp: '--',
    type: '环境模拟器',
  },
  {
    id: 'DEV-005',
    status: 'online',
    task: '指令待命',
    temp: 23.5,
    type: '物联网网关',
  },
]

const taskQueue = [
  {
    id: 'T-001',
    device: 'DEV-001',
    type: '标准测试',
    status: 'running',
    command: '即热管参数测试',
  },
  {
    id: 'T-002',
    device: 'DEV-003',
    type: '老化测试',
    status: 'running',
    command: '模组老化测试',
  },
  {
    id: 'T-003',
    device: 'DEV-002',
    type: 'algorithm',
    status: 'waiting',
    command: '测试用例验证',
  },
]

const alerts = [
  {
    id: 'A-001',
    level: 'high',
    message: '设备#002: 出水温度超过95°C阈值！',
    time: '10:23:15',
  },
  {
    id: 'A-002',
    level: 'medium',
    message: '指令#CMD-123执行超时',
    time: '10:25:42',
  },
]

const commandLogs = [
  {
    id: 'CMD-001',
    type: 'scene',
    name: '实验环境搭建',
    status: 'success',
    time: '10:15:30',
    device: 'DEV-001',
  },
  {
    id: 'CMD-002',
    type: 'base',
    name: '电源开启',
    status: 'success',
    time: '10:16:45',
    device: 'DEV-002',
  },
  {
    id: 'CMD-003',
    type: 'scene',
    name: '即热管测试',
    status: 'running',
    time: '10:18:20',
    device: 'DEV-001',
  },
]

const heatingPipeData = [
  {
    parameter: '额定电阻',
    design: '50.0 Ω',
    spec: '48.0 - 52.0 Ω',
    actual: '51.2 Ω',
    deviation: '+2.4%',
    status: 'good',
  },
  {
    parameter: '最大电流',
    design: '10.0 A',
    spec: '9.5 - 10.5 A',
    actual: '9.8 A',
    deviation: '-2.0%',
    status: 'good',
  },
  {
    parameter: '升温速率',
    design: '2.5 °C/s',
    spec: '2.3 - 2.7 °C/s',
    actual: '2.2 °C/s',
    deviation: '-12.0%',
    status: 'bad',
  },
]

const testCases = [
  {
    id: 'TC-2023-001',
    model: 'WH-1000',
    created: '2023-10-15',
    passRate: 98.5,
    status: 'active',
  },
  {
    id: 'TC-2023-002',
    model: 'WH-2000',
    created: '2023-10-16',
    passRate: 95.2,
    status: 'active',
  },
  {
    id: 'TC-2023-003',
    model: 'WH-1000',
    created: '2023-10-17',
    passRate: 99.1,
    status: 'inactive',
  },
]

const sceneCommands = [
  {
    id: 'SC-001',
    name: '实验环境搭建指令',
    description: '搭建标准实验测试环境',
    type: 'environment',
  },
  {
    id: 'SC-002',
    name: '测试环境搭建指令',
    description: '配置完整测试环境参数',
    type: 'test',
  },
  {
    id: 'SC-003',
    name: '老化环境搭建指令',
    description: '设置老化测试条件',
    type: 'aging',
  },
  {
    id: 'SC-004',
    name: '即热管参数测试指令',
    description: '执行即热管全面参数测试',
    type: 'heating',
  },
  {
    id: 'SC-005',
    name: '抽水泵参数测试指令',
    description: '执行水泵性能测试',
    type: 'pump',
  },
  {
    id: 'SC-006',
    name: '模组参数测试指令',
    description: '完整模组参数采集',
    type: 'module',
  },
  {
    id: 'SC-007',
    name: '测试用例生成指令',
    description: '根据测试数据生成用例',
    type: 'generate',
  },
  {
    id: 'SC-008',
    name: '用例验证测试指令',
    description: '执行用例验证测试',
    type: 'verify',
  },
  {
    id: 'SC-009',
    name: '模组老化测试指令',
    description: '启动模组老化测试程序',
    type: 'aging-test',
  },
]

const maintenanceData = [
  {
    id: 'M-001',
    device: 'DEV-001',
    type: '日常保养',
    planDate: '2023-10-25',
    status: 'planned',
  },
  {
    id: 'M-002',
    device: 'DEV-003',
    type: '校准',
    planDate: '2023-10-20',
    status: 'completed',
  },
  {
    id: 'M-003',
    device: 'DEV-002',
    type: '维修',
    planDate: '2023-10-18',
    status: 'processing',
  },
]

// 图表配置
const getChartOption = () => ({
  grid: { top: 8, right: 8, bottom: 24, left: 36 },
  xAxis: { type: 'category', data: Array.from({ length: 60 }, (_, i) => i) },
  yAxis: { type: 'value' },
  series: [
    {
      data: Array.from({ length: 60 }, () => Math.random() * 50 + 20),
      type: 'line',
      smooth: true,
      name: '温度',
    },
    {
      data: Array.from({ length: 60 }, () => Math.random() * 5 + 8),
      type: 'line',
      smooth: true,
      name: '电流',
    },
  ],
  tooltip: { trigger: 'axis' },
  legend: { data: ['温度', '电流'] },
})

// 1. 总控中心驾驶舱 - 增强版
const Dashboard = () => (
  <div style={{ padding: '24px' }}>
    <Row gutter={16}>
      {kpiData.map((item, index) => (
        <Col span={6} key={index} style={{ marginBottom: '16px' }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  fontSize: '32px',
                  color: item.color,
                  marginRight: '16px',
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                  {item.value}
                </div>
                <div style={{ color: '#999' }}>{item.title}</div>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>

    <Row gutter={16}>
      <Col span={8}>
        <Card title="设备状态" bordered={false}>
          <List
            dataSource={deviceList}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={
                    <Avatar
                      style={{
                        backgroundColor:
                          item.status === 'online'
                            ? '#52c41a'
                            : item.status === 'busy'
                            ? '#faad14'
                            : '#d9d9d9',
                      }}
                    >
                      {item.status === 'online'
                        ? 'O'
                        : item.status === 'busy'
                        ? 'B'
                        : 'X'}
                    </Avatar>
                  }
                  title={
                    <a>
                      {item.id} ({item.type})
                    </a>
                  }
                  description={
                    <>
                      <Tag
                        color={
                          item.status === 'online'
                            ? 'green'
                            : item.status === 'busy'
                            ? 'orange'
                            : 'default'
                        }
                      >
                        {item.task}
                      </Tag>
                      温度: {item.temp}°C
                    </>
                  }
                />
              </List.Item>
            )}
          />
        </Card>
      </Col>

      <Col span={8}>
        <Card title="任务队列" bordered={false}>
          <List
            dataSource={taskQueue}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  title={item.id}
                  description={`设备: ${item.device} | 指令: ${item.command}`}
                />
                <Tag color={item.status === 'running' ? 'blue' : 'default'}>
                  {item.status === 'running' ? '进行中' : '等待中'}
                </Tag>
              </List.Item>
            )}
          />
        </Card>
      </Col>

      <Col span={8}>
        <Card title="指令执行日志" bordered={false}>
          <List
            dataSource={commandLogs}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={
                    <Avatar
                      size="small"
                      style={{
                        backgroundColor:
                          item.status === 'success'
                            ? '#52c41a'
                            : item.status === 'running'
                            ? '#1890ff'
                            : '#faad14',
                      }}
                    >
                      {item.status === 'success'
                        ? 'S'
                        : item.status === 'running'
                        ? 'R'
                        : 'F'}
                    </Avatar>
                  }
                  title={item.name}
                  description={`${item.time} | ${item.device}`}
                />
              </List.Item>
            )}
          />
        </Card>
      </Col>
    </Row>

    <Row gutter={16} style={{ marginTop: '16px' }}>
      <Col span={12}>
        <Card title="报警信息" bordered={false}>
          <List
            dataSource={alerts}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={
                    <WarningOutlined
                      style={{
                        color: item.level === 'high' ? '#ff4d4f' : '#faad14',
                      }}
                    />
                  }
                  title={item.message}
                  description={item.time}
                />
              </List.Item>
            )}
          />
        </Card>
      </Col>

      <Col span={12}>
        <Card
          title="实时监控 (DEV-001)"
          bordered={false}
          extra={<a>查看更多</a>}
        >
          <div
            style={{
              height: '200px',
              backgroundColor: '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '6px',
            }}
          >
            <div style={{ textAlign: 'center', color: '#999' }}>
              <div style={{ fontSize: '48px' }}>📹</div>
              <div>实时视频流预览</div>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  </div>
)

// 2. 实验环境管理 - 增强版
const EnvironmentManagement = () => {
  const [stages] = useState([
    { id: 1, name: '阶段1: 全功率加热', duration: 30, voltage: 220, temp: 25 },
    { id: 2, name: '阶段2: 恒温保持', duration: 30, voltage: 180, temp: 85 },
    {
      id: 3,
      name: '阶段3: 模拟流量冲击',
      duration: 10,
      voltage: 220,
      temp: 25,
    },
  ])
  const [selectedStage, setSelectedStage] = useState(1)

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div
          style={{
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ marginRight: '8px' }}
            >
              新建测试方案
            </Button>
            <Select
              defaultValue="default"
              style={{ width: 200 }}
              placeholder="从模板加载"
            >
              <Option value="default">标准温升测试模板</Option>
              <Option value="aging">老化测试模板</Option>
            </Select>
          </div>
          <Button icon={<CloudOutlined />}>调用场景指令</Button>
        </div>

        <Divider />

        <Row gutter={16}>
          <Col span={12}>
            <Card title="测试阶段配置" size="small">
              <Timeline>
                {stages.map((stage) => (
                  <Timeline.Item key={stage.id}>
                    <div
                      style={{
                        padding: '8px',
                        border:
                          selectedStage === stage.id
                            ? '2px solid #1890ff'
                            : '1px solid #d9d9d9',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                      onClick={() => setSelectedStage(stage.id)}
                    >
                      <div style={{ fontWeight: 'bold' }}>{stage.name}</div>
                      <div>时长: {stage.duration}秒</div>
                    </div>
                  </Timeline.Item>
                ))}
              </Timeline>
              <Button type="dashed" block style={{ marginTop: '16px' }}>
                <PlusOutlined /> 添加阶段
              </Button>
            </Card>
          </Col>

          <Col span={12}>
            <Card
              title={`参数设置 - ${
                stages.find((s) => s.id === selectedStage)?.name
              }`}
              size="small"
            >
              <Form layout="vertical">
                <Form.Item label="阶段时长 (秒)">
                  <InputNumber
                    min={1}
                    defaultValue={30}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
                <Form.Item label="输入电压 (V)">
                  <InputNumber
                    min={0}
                    defaultValue={220}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
                <Form.Item label="模拟环境温度 (°C)">
                  <InputNumber
                    min={0}
                    defaultValue={25}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
                <Form.Item label="模拟水流速率 (L/min)">
                  <InputNumber
                    min={0}
                    defaultValue={1.5}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>

        <Divider />
        <div style={{ textAlign: 'center' }}>
          <Button type="primary" style={{ marginRight: '8px' }}>
            预览曲线
          </Button>
          <Button style={{ marginRight: '8px' }}>保存为模板</Button>
          <Button type="primary" danger>
            下发至设备
          </Button>
        </div>
      </Card>
    </div>
  )
}

// 3. 物联网指令管理
const IoTCommandManagement = () => {
  const [activeTab, setActiveTab] = useState('scene')

  const baseCommandColumns = [
    { title: '指令ID', dataIndex: 'id', key: 'id' },
    { title: '指令名称', dataIndex: 'name', key: 'name' },
    { title: '目标设备', dataIndex: 'device', key: 'device' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EditOutlined />}>
            编辑
          </Button>
          <Button size="small" icon={<PlayCircleFilled />} type="primary">
            执行
          </Button>
          <Popconfirm
            title="确定删除此指令吗？"
            onConfirm={() => message.success('指令已删除')}
          >
            <Button size="small" icon={<DeleteOutlined />} danger>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  const sceneCommandColumns = [
    { title: '指令ID', dataIndex: 'id', key: 'id' },
    { title: '指令名称', dataIndex: 'name', key: 'name' },
    { title: '描述', dataIndex: 'description', key: 'description' },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag>{type}</Tag>,
    },
    {
      title: '操作',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EyeOutlined />}>
            查看
          </Button>
          <Button size="small" icon={<PlayCircleFilled />} type="primary">
            执行
          </Button>
          <Button size="small" icon={<EditOutlined />}>
            配置
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="场景指令管理" key="scene">
            <div style={{ marginBottom: '16px' }}>
              <Button type="primary" icon={<PlusOutlined />}>
                新建场景指令
              </Button>
            </div>
            <Table
              columns={sceneCommandColumns}
              dataSource={sceneCommands}
              rowKey="id"
            />
          </TabPane>
          <TabPane tab="基础指令管理" key="base">
            <div style={{ marginBottom: '16px' }}>
              <Button type="primary" icon={<PlusOutlined />}>
                新建基础指令
              </Button>
            </div>
            <Table columns={baseCommandColumns} dataSource={[]} rowKey="id" />
          </TabPane>
          <TabPane tab="指令执行日志" key="logs">
            <div style={{ marginBottom: '16px' }}>
              <RangePicker style={{ marginRight: '8px' }} />
              <Select
                placeholder="选择设备"
                style={{ width: 150, marginRight: '8px' }}
              >
                <Option value="all">所有设备</Option>
                <Option value="DEV-001">DEV-001</Option>
                <Option value="DEV-002">DEV-002</Option>
              </Select>
              <Button type="primary">查询</Button>
            </div>
            <Table
              columns={baseCommandColumns}
              dataSource={commandLogs}
              rowKey="id"
            />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  )
}

// 4. 测试治具管理
const FixtureManagement = () => {
  const [activeTab, setActiveTab] = useState('testcases')

  const testCaseColumns = [
    { title: '用例ID', dataIndex: 'id', key: 'id' },
    { title: '关联模组', dataIndex: 'model', key: 'model' },
    { title: '生成时间', dataIndex: 'created', key: 'created' },
    {
      title: '通过率',
      dataIndex: 'passRate',
      key: 'passRate',
      render: (rate) => (
        <Progress
          percent={rate}
          size="small"
          status={rate > 95 ? 'success' : 'normal'}
        />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '激活' : '停用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EyeOutlined />}>
            查看
          </Button>
          <Button size="small" icon={<EditOutlined />}>
            编辑
          </Button>
          <Button size="small" icon={<PlayCircleFilled />} type="primary">
            启动
          </Button>
          <Button size="small" icon={<FileTextOutlined />}>
            日志
          </Button>
          <Popconfirm
            title="确定移除此用例吗？"
            onConfirm={() => message.success('用例已移除')}
          >
            <Button size="small" icon={<DeleteOutlined />} danger>
              移除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  const maintenanceColumns = [
    { title: '维护ID', dataIndex: 'id', key: 'id' },
    { title: '设备', dataIndex: 'device', key: 'device' },
    { title: '维护类型', dataIndex: 'type', key: 'type' },
    { title: '计划日期', dataIndex: 'planDate', key: 'planDate' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag
          color={
            status === 'completed'
              ? 'green'
              : status === 'processing'
              ? 'orange'
              : 'blue'
          }
        >
          {status === 'completed'
            ? '已完成'
            : status === 'processing'
            ? '进行中'
            : '已计划'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EditOutlined />}>
            编辑
          </Button>
          <Button size="small" icon={<PoweroffOutlined />} type="primary">
            执行维护
          </Button>
          <Popconfirm
            title="确定移除此维护计划吗？"
            onConfirm={() => message.success('维护计划已移除')}
          >
            <Button size="small" icon={<DeleteOutlined />} danger>
              移除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="测试用例管理" key="testcases">
            <div
              style={{
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <Input.Search placeholder="搜索测试用例" style={{ width: 300 }} />
              <Button type="primary" icon={<PlusOutlined />}>
                新增用例
              </Button>
            </div>
            <Table
              columns={testCaseColumns}
              dataSource={testCases}
              rowKey="id"
            />
          </TabPane>
          <TabPane tab="设备维护" key="maintenance">
            <div
              style={{
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <Input.Search placeholder="搜索维护计划" style={{ width: 300 }} />
              <Button type="primary" icon={<PlusOutlined />}>
                新增维护
              </Button>
            </div>
            <Table
              columns={maintenanceColumns}
              dataSource={maintenanceData}
              rowKey="id"
            />
          </TabPane>
          <TabPane tab="维护日志" key="logs">
            <div style={{ marginBottom: '16px' }}>
              <RangePicker style={{ marginRight: '8px' }} />
              <Select
                placeholder="选择设备"
                style={{ width: 150, marginRight: '8px' }}
              >
                <Option value="all">所有设备</Option>
                <Option value="DEV-001">DEV-001</Option>
                <Option value="DEV-002">DEV-002</Option>
              </Select>
              <Button type="primary">查询</Button>
            </div>
            <Table
              columns={maintenanceColumns}
              dataSource={maintenanceData.filter(
                (item) => item.status === 'completed'
              )}
              rowKey="id"
            />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  )
}

// 5. 实时测试监控 - 增强版
const RealTimeMonitoring = () => (
  <div style={{ padding: '24px' }}>
    <Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <div>
          <Tag color="blue">进行中</Tag>
          <span style={{ marginLeft: '8px' }}>
            测试ID: T-20231020-001 | 设备: DEV-001 | 运行时间: 00:12:34
          </span>
        </div>
        <Space>
          <Button icon={<CloudOutlined />}>发送指令</Button>
          <Button>暂停</Button>
          <Button danger>紧急停止</Button>
          <Button>截图</Button>
        </Space>
      </div>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="实时视频监控" size="small">
            <div
              style={{
                height: '300px',
                backgroundColor: '#f5f5f5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '6px',
              }}
            >
              <div style={{ textAlign: 'center', color: '#999' }}>
                <VideoCameraOutlined style={{ fontSize: '48px' }} />
                <div>实时视频流</div>
              </div>
            </div>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="实时数据曲线" size="small">
            <ReactECharts
              option={getChartOption()}
              style={{ height: '300px' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: '16px' }}>
        <Col span={6}>
          <Card size="small">
            <Statistic title="当前温度" value={78.3} suffix="°C" />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic title="当前电流" value={9.2} suffix="A" />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic title="水流速" value={1.5} suffix="L/min" />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic title="输入电压" value={219.8} suffix="V" />
          </Card>
        </Col>
      </Row>

      <Card title="指令控制面板" style={{ marginTop: '16px' }}>
        <Space>
          <Button icon={<PlayCircleFilled />} type="primary">
            执行即热管测试
          </Button>
          <Button icon={<PlayCircleFilled />} type="primary">
            执行水泵测试
          </Button>
          <Button icon={<PlayCircleFilled />} type="primary">
            生成测试用例
          </Button>
          <Button icon={<PlayCircleFilled />} type="primary">
            验证测试用例
          </Button>
        </Space>
      </Card>
    </Card>
  </div>
)

// 6. 器件参数对比 - 增强版
const ComponentComparison = () => {
  const columns = [
    { title: '参数', dataIndex: 'parameter', key: 'parameter' },
    { title: '设计标准', dataIndex: 'design', key: 'design' },
    { title: '规格书参数', dataIndex: 'spec', key: 'spec' },
    { title: '实测参数', dataIndex: 'actual', key: 'actual' },
    {
      title: '偏差',
      dataIndex: 'deviation',
      key: 'deviation',
      render: (text, record) => (
        <Tag color={record.status === 'good' ? 'green' : 'red'}>{text}</Tag>
      ),
    },
  ]

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div
          style={{
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Select
            defaultValue="T-20231020-001"
            style={{ width: 300 }}
            placeholder="选择测试任务"
          >
            <Option value="T-20231020-001">T-20231020-001 - 标准测试</Option>
            <Option value="T-20231020-002">T-20231020-002 - 老化测试</Option>
          </Select>
          <Button icon={<CloudOutlined />}>从指令结果导入</Button>
        </div>

        <Tabs defaultActiveKey="heatingPipe">
          <TabPane tab="发热管参数" key="heatingPipe">
            <Table
              columns={columns}
              dataSource={heatingPipeData}
              pagination={false}
            />
          </TabPane>
          <TabPane tab="水泵参数" key="pump">
            <div
              style={{ textAlign: 'center', padding: '40px', color: '#999' }}
            >
              暂无水泵测试数据
            </div>
          </TabPane>
          <TabPane tab="温度传感器" key="sensor">
            <div
              style={{ textAlign: 'center', padding: '40px', color: '#999' }}
            >
              暂无传感器测试数据
            </div>
          </TabPane>
        </Tabs>

        <Divider />
        <Button type="primary">导出PDF报告</Button>
        <Button style={{ marginLeft: '8px' }}>导出Excel数据</Button>
        <Button style={{ marginLeft: '8px' }} icon={<CloudOutlined />}>
          生成测试用例指令
        </Button>
      </Card>
    </div>
  )
}

// 7. AI算法分析 - 增强版
const AIAnalysis = () => (
  <div style={{ padding: '24px' }}>
    <Card>
      <Row gutter={16}>
        <Col span={12}>
          <Card title="加热特性曲线" size="small">
            <ReactECharts
              option={getChartOption()}
              style={{ height: '300px' }}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="余温衰减特性" size="small">
            <ReactECharts
              option={getChartOption()}
              style={{ height: '300px' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="AI算法分析报告" style={{ marginTop: '16px' }}>
        <Descriptions bordered column={1}>
          <Descriptions.Item label="匹配算法类型">
            PID模糊控制算法V2.3
          </Descriptions.Item>
          <Descriptions.Item label="温度控制精度">±0.8°C</Descriptions.Item>
          <Descriptions.Item label="响应时间">＜2.5秒</Descriptions.Item>
          <Descriptions.Item label="能耗优化率">12.3%</Descriptions.Item>
          <Descriptions.Item label="推荐参数">
            P=0.85, I=0.12, D=0.04, 模糊阈值=±1.2°C
          </Descriptions.Item>
        </Descriptions>

        <Divider />
        <Space>
          <Button type="primary">下发验证测试</Button>
          <Button>编译并生成代码</Button>
          <Button icon={<CloudOutlined />}>生成测试用例指令</Button>
        </Space>
      </Card>
    </Card>
  </div>
)

// 8. 测试用例管理 - 增强版
// 8. 测试用例管理 - 增强版（包含新增功能）
const TestCaseManagement = () => {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [form] = Form.useForm()
  const [testCases, setTestCases] = useState([
    {
      id: 'TC-2023-001',
      name: '即热管基本性能测试',
      model: 'WH-1000',
      algorithmVersion: 'PID-V2.3',
      created: '2023-10-15',
      passRate: 98.5,
      status: 'verified',
      dataPoints: 1250,
      priority: 'high',
    },
    {
      id: 'TC-2023-002',
      name: '水泵流量稳定性测试',
      model: 'WH-2000',
      algorithmVersion: 'PID-V2.1',
      created: '2023-10-16',
      passRate: 95.2,
      status: 'verified',
      dataPoints: 980,
      priority: 'medium',
    },
    {
      id: 'TC-2023-003',
      name: '高温老化测试',
      model: 'WH-1000',
      algorithmVersion: 'PID-V2.4',
      created: '2023-10-17',
      passRate: 99.1,
      status: 'testing',
      dataPoints: 450,
      priority: 'low',
    },
  ])

  const columns = [
    { title: '用例ID', dataIndex: 'id', key: 'id', width: 120 },
    { title: '用例名称', dataIndex: 'name', key: 'name', width: 150 },
    { title: '关联型号', dataIndex: 'model', key: 'model', width: 100 },
    {
      title: '算法版本',
      dataIndex: 'algorithmVersion',
      key: 'algorithmVersion',
      width: 100,
    },
    { title: '创建时间', dataIndex: 'created', key: 'created', width: 120 },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => (
        <Tag
          color={
            priority === 'high'
              ? 'red'
              : priority === 'medium'
              ? 'orange'
              : 'green'
          }
        >
          {priority === 'high' ? '高' : priority === 'medium' ? '中' : '低'}
        </Tag>
      ),
      width: 80,
    },
    {
      title: '通过率',
      dataIndex: 'passRate',
      key: 'passRate',
      render: (rate) => (
        <Progress
          percent={rate}
          size="small"
          status={rate > 95 ? 'success' : 'normal'}
        />
      ),
      width: 120,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag
          color={
            status === 'verified'
              ? 'green'
              : status === 'testing'
              ? 'blue'
              : 'orange'
          }
        >
          {status === 'verified'
            ? '已验证'
            : status === 'testing'
            ? '测试中'
            : '待验证'}
        </Tag>
      ),
      width: 100,
    },
    {
      title: '操作',
      key: 'actions',
      fixed: 'right',
      width: 200,
      render: (_, record) => (
        <Space>
          <Tooltip title="查看详情">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="编辑用例">
            <Button size="small" icon={<EditOutlined />} />
          </Tooltip>
          <Tooltip title="执行测试">
            <Button size="small" icon={<PlayCircleFilled />} type="primary" />
          </Tooltip>
          <Tooltip title="导出报告">
            <Button size="small" icon={<FileTextOutlined />} />
          </Tooltip>
        </Space>
      ),
    },
  ]

  const showModal = () => {
    setIsModalVisible(true)
  }

  const handleOk = () => {
    form.validateFields().then((values) => {
      const newTestCase = {
        id: `TC-${new Date().getFullYear()}-${String(
          testCases.length + 1
        ).padStart(3, '0')}`,
        name: values.name,
        model: values.model,
        algorithmVersion: values.algorithmVersion,
        created: new Date().toISOString().split('T')[0],
        passRate: 0,
        status: 'pending',
        dataPoints: 0,
        priority: values.priority,
        ...values,
      }

      setTestCases([...testCases, newTestCase])
      setIsModalVisible(false)
      form.resetFields()
      message.success('测试用例创建成功！')
    })
  }

  const handleCancel = () => {
    setIsModalVisible(false)
    form.resetFields()
  }

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div
          style={{
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Input.Search
            placeholder="搜索测试用例（ID、名称、型号）"
            style={{ width: 300 }}
            allowClear
          />
          <Space>
            <Select placeholder="状态筛选" style={{ width: 100 }} allowClear>
              <Option value="verified">已验证</Option>
              <Option value="testing">测试中</Option>
              <Option value="pending">待验证</Option>
            </Select>
            <Select placeholder="优先级" style={{ width: 100 }} allowClear>
              <Option value="high">高</Option>
              <Option value="medium">中</Option>
              <Option value="low">低</Option>
            </Select>
            <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
              新建用例
            </Button>
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={testCases}
          rowKey="id"
          scroll={{ x: 1000 }}
          pagination={{
            total: testCases.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条用例`,
          }}
        />

        {/* 新建用例模态框 */}
        <Modal
          title="新建测试用例"
          open={isModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
          width={800}
          okText="创建"
          cancelText="取消"
        >
          <Form form={form} layout="vertical" style={{ marginTop: '20px' }}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="name"
                  label="用例名称"
                  rules={[{ required: true, message: '请输入用例名称' }]}
                >
                  <Input placeholder="请输入用例名称" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="model"
                  label="产品型号"
                  rules={[{ required: true, message: '请选择产品型号' }]}
                >
                  <Select placeholder="选择产品型号">
                    <Option value="WH-1000">WH-1000</Option>
                    <Option value="WH-2000">WH-2000</Option>
                    <Option value="WH-3000">WH-3000</Option>
                    <Option value="WH-4000">WH-4000</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="description" label="用例描述">
              <TextArea rows={3} placeholder="请输入用例描述和测试目的" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="algorithmVersion"
                  label="算法版本"
                  rules={[{ required: true, message: '请选择算法版本' }]}
                >
                  <Select placeholder="选择算法版本">
                    <Option value="PID-V2.3">PID-V2.3</Option>
                    <Option value="PID-V2.4">PID-V2.4</Option>
                    <Option value="Fuzzy-V1.0">Fuzzy-V1.0</Option>
                    <Option value="AI-V3.0">AI-V3.0</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="priority"
                  label="优先级"
                  rules={[{ required: true, message: '请选择优先级' }]}
                >
                  <Select placeholder="选择优先级">
                    <Option value="high">高</Option>
                    <Option value="medium">中</Option>
                    <Option value="low">低</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="duration"
                  label="测试时长(秒)"
                  rules={[{ required: true, message: '请输入测试时长' }]}
                >
                  <InputNumber
                    min={10}
                    max={3600}
                    style={{ width: '100%' }}
                    placeholder="测试时长"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Card
              title="测试参数设置"
              size="small"
              style={{ marginBottom: '16px' }}
            >
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    name="voltage"
                    label="电压(V)"
                    rules={[{ required: true, message: '请输入电压值' }]}
                  >
                    <InputNumber
                      min={180}
                      max={250}
                      step={5}
                      style={{ width: '100%' }}
                      placeholder="220"
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="targetTemperature"
                    label="目标温度(°C)"
                    rules={[{ required: true, message: '请输入目标温度' }]}
                  >
                    <InputNumber
                      min={20}
                      max={100}
                      style={{ width: '100%' }}
                      placeholder="85"
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="flowRate"
                    label="水流速(L/min)"
                    rules={[{ required: true, message: '请输入水流速' }]}
                  >
                    <InputNumber
                      min={0.5}
                      max={3.0}
                      step={0.1}
                      style={{ width: '100%' }}
                      placeholder="1.5"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            <Card
              title="通过标准"
              size="small"
              style={{ marginBottom: '16px' }}
            >
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    name="tempTolerance"
                    label="温度精度(±°C)"
                    rules={[{ required: true, message: '请输入温度精度' }]}
                  >
                    <InputNumber
                      min={0.1}
                      max={5.0}
                      step={0.1}
                      style={{ width: '100%' }}
                      placeholder="1.0"
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="responseTime"
                    label="响应时间(秒)"
                    rules={[{ required: true, message: '请输入响应时间' }]}
                  >
                    <InputNumber
                      min={0.5}
                      max={10.0}
                      step={0.1}
                      style={{ width: '100%' }}
                      placeholder="2.5"
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="stability"
                    label="稳定性(%)"
                    rules={[{ required: true, message: '请输入稳定性要求' }]}
                  >
                    <InputNumber
                      min={90}
                      max={100}
                      style={{ width: '100%' }}
                      placeholder="98"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            <Form.Item name="remarks" label="备注信息">
              <TextArea rows={2} placeholder="请输入额外的备注信息" />
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  )
}

// 主应用组件
const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const menuItems = [
    { key: 'dashboard', label: '总控中心', icon: <DashboardOutlined /> },
    { key: 'environment', label: '实验环境', icon: <ExperimentOutlined /> },
    { key: 'monitoring', label: '实时监控', icon: <MonitorOutlined /> },
    { key: 'comparison', label: '器件对比', icon: <ApartmentOutlined /> },
    { key: 'analysis', label: 'AI分析', icon: <FundOutlined /> },
    { key: 'testcases', label: '用例管理', icon: <DatabaseOutlined /> },
    { key: 'iot', label: '物联网指令', icon: <CloudOutlined /> },
    // { key: 'fixture', label: '测试治具', icon: <ToolOutlined /> },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'environment':
        return <EnvironmentManagement />
      case 'monitoring':
        return <RealTimeMonitoring />
      case 'comparison':
        return <ComponentComparison />
      case 'analysis':
        return <AIAnalysis />
      case 'testcases':
        return <TestCaseManagement />
      case 'iot':
        return <IoTCommandManagement />
      case 'fixture':
        return <FixtureManagement />
      default:
        return <Dashboard />
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* 侧边栏 - 白底风格 */}
      <div
        style={{
          width: '220px',
          backgroundColor: 'white',
          boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
          borderRight: '1px solid #f0f0f0',
        }}
      >
        <div
          style={{
            padding: '20px 16px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#1890ff',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <SettingOutlined style={{ marginRight: '8px' }} />
          AI开发系统
        </div>
        <div style={{ padding: '16px 0' }}>
          {menuItems.map((item) => (
            <div
              key={item.key}
              onClick={() => setCurrentPage(item.key)}
              style={{
                padding: '14px 20px',
                cursor: 'pointer',
                backgroundColor:
                  currentPage === item.key ? '#e6f7ff' : 'transparent',
                color: currentPage === item.key ? '#1890ff' : '#595959',
                borderRight:
                  currentPage === item.key
                    ? '3px solid #1890ff'
                    : '3px solid transparent',
                display: 'flex',
                alignItems: 'center',
                margin: '4px 0',
                transition: 'all 0.3s',
                fontWeight: currentPage === item.key ? '600' : 'normal',
              }}
            >
              <span
                style={{
                  marginRight: '12px',
                  color: currentPage === item.key ? '#1890ff' : '#8c8c8c',
                  fontSize: '16px',
                }}
              >
                {item.icon}
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* 主内容区 */}
      <div style={{ flex: 1, backgroundColor: '#f5f7fa', overflow: 'auto' }}>
        {renderPage()}
      </div>
    </div>
  )
}

export default App
