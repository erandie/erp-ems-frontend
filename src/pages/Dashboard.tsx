import React, { useState, useEffect } from 'react';
import {
    Card,
    Row,
    Col,
    Statistic,
    Space,
    List,
    Avatar,
    Tag,
    Progress,
    Badge,
    Timeline
} from 'antd';
import {
    UserOutlined,
    TeamOutlined,
    BookOutlined,
    DollarOutlined,
    FileTextOutlined,
    RiseOutlined,
    BellOutlined,
    CalendarOutlined,
    ClockCircleOutlined,
    WarningOutlined,
    HeartOutlined,
} from '@ant-design/icons';
import { Line, Pie, Column } from '@ant-design/plots';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import '../css/Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState({});
    const [recentActivities, setRecentActivities] = useState([]);
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [notifications, setNotifications] = useState([]);

    // Mock data - replace with actual API calls
    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            // Mock data for demonstration
            setTimeout(() => {
                setStats({
                    totalStudents: 1250,
                    totalTeachers: 85,
                    totalStaff: 42,
                    totalRevenue: 1250000,
                    pendingFees: 245000,
                    activeCourses: 48,
                    attendanceRate: 94,
                    upcomingEvents: 8
                });

                setRecentActivities([
                    {
                        id: 1,
                        user: 'John Doe',
                        action: 'created a new journal entry',
                        target: 'JE-2024-001',
                        time: '5 minutes ago',
                        type: 'journal',
                        avatar: 'JD'
                    },
                    {
                        id: 2,
                        user: 'Sarah Smith',
                        action: 'added a new student',
                        target: 'Emma Watson',
                        time: '15 minutes ago',
                        type: 'user',
                        avatar: 'SS'
                    },
                    {
                        id: 3,
                        user: 'Mike Johnson',
                        action: 'updated account',
                        target: 'Accounts Payable',
                        time: '1 hour ago',
                        type: 'account',
                        avatar: 'MJ'
                    },
                    {
                        id: 4,
                        user: 'Lisa Brown',
                        action: 'posted journal entry',
                        target: 'JE-2024-003',
                        time: '2 hours ago',
                        type: 'journal',
                        avatar: 'LB'
                    },
                    {
                        id: 5,
                        user: 'David Lee',
                        action: 'modified user permissions',
                        target: 'Teacher Role',
                        time: '3 hours ago',
                        type: 'user',
                        avatar: 'DL'
                    }
                ]);

                setUpcomingEvents([
                    {
                        id: 1,
                        title: 'Parent-Teacher Meeting',
                        date: '2024-02-01T10:00:00',
                        type: 'meeting',
                        attendees: 45
                    },
                    {
                        id: 2,
                        title: 'Fee Submission Deadline',
                        date: '2024-01-30T23:59:00',
                        type: 'deadline',
                        priority: 'high'
                    },
                    {
                        id: 3,
                        title: 'Staff Meeting',
                        date: '2024-01-29T14:30:00',
                        type: 'meeting',
                        attendees: 25
                    },
                    {
                        id: 4,
                        title: 'Exam Board Meeting',
                        date: '2024-02-05T09:00:00',
                        type: 'meeting',
                        attendees: 12
                    },
                    {
                        id: 5,
                        title: 'Holiday - Republic Day',
                        date: '2024-01-26',
                        type: 'holiday'
                    }
                ]);

                setNotifications([
                    {
                        id: 1,
                        title: 'Pending Approvals',
                        message: '5 journal entries waiting for approval',
                        type: 'warning',
                        time: '10 minutes ago'
                    },
                    {
                        id: 2,
                        title: 'Fee Reminder',
                        message: 'Fee submission deadline approaching',
                        type: 'info',
                        time: '1 hour ago'
                    },
                    {
                        id: 3,
                        title: 'System Update',
                        message: 'System maintenance scheduled tonight',
                        type: 'success',
                        time: '2 hours ago'
                    }
                ]);

                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error('Failed to fetch dashboard data');
            setLoading(false);
        }
    };

    // Chart configurations
    const revenueData = [
        { month: 'Jan', revenue: 85000 },
        { month: 'Feb', revenue: 92000 },
        { month: 'Mar', revenue: 88000 },
        { month: 'Apr', revenue: 95000 },
        { month: 'May', revenue: 102000 },
        { month: 'Jun', revenue: 98000 },
        { month: 'Jul', revenue: 105000 },
        { month: 'Aug', revenue: 110000 },
        { month: 'Sep', revenue: 108000 },
        { month: 'Oct', revenue: 115000 },
        { month: 'Nov', revenue: 112000 },
        { month: 'Dec', revenue: 125000 }
    ];

    const userDistribution = [
        { type: 'Students', value: 1250 },
        { type: 'Teachers', value: 85 },
        { type: 'Staff', value: 42 },
        { type: 'Parents', value: 380 }
    ];

    const attendanceData = [
        { class: 'Grade 1', attendance: 96 },
        { class: 'Grade 2', attendance: 94 },
        { class: 'Grade 3', attendance: 92 },
        { class: 'Grade 4', attendance: 95 },
        { class: 'Grade 5', attendance: 97 },
        { class: 'Grade 6', attendance: 93 },
        { class: 'Grade 7', attendance: 91 },
        { class: 'Grade 8', attendance: 94 },
        { class: 'Grade 9', attendance: 89 },
        { class: 'Grade 10', attendance: 88 }
    ];

    const lineConfig = {
        data: revenueData,
        xField: 'month',
        yField: 'revenue',
        smooth: true,
        color: '#f6b0c5',
        lineStyle: {
            lineWidth: 3,
        },
        point: {
            size: 5,
            shape: 'circle',
            style: {
                fill: '#cc99aa',
                stroke: '#fff',
                lineWidth: 2,
            },
        },
        tooltip: {
            showMarkers: true,
        },
        interactions: [{ type: 'marker-active' }],
    };

    const pieConfig = {
        data: userDistribution,
        angleField: 'value',
        colorField: 'type',
        color: ['#f8c3d4', '#f6b0c5', '#e5b0c0', '#d9a0b5'],
        radius: 0.8,
        label: {
            type: 'outer',
            content: '{name}: {percentage}',
        },
        interactions: [{ type: 'element-active' }],
    };

    const columnConfig = {
        data: attendanceData,
        xField: 'class',
        yField: 'attendance',
        color: '#f6b0c5',
        label: {
            position: 'top',
            style: {
                fill: '#7c5a6b',
                fontSize: 12,
            },
        },
        maxColumnWidth: 40,
    };

    const getEventIcon = (type) => {
        const icons = {
            meeting: <CalendarOutlined style={{ color: '#8aa6c9' }} />,
            deadline: <WarningOutlined style={{ color: '#e6a0b0' }} />,
            holiday: <HeartOutlined style={{ color: '#b5a0d0' }} />
        };
        return icons[type] || <CalendarOutlined />;
    };

    const getActivityIcon = (type) => {
        const icons = {
            journal: <FileTextOutlined />,
            user: <UserOutlined />,
            account: <DollarOutlined />
        };
        return icons[type] || <BellOutlined />;
    };

    const quickActions = [
        {
            title: 'Add Student',
            icon: <UserOutlined />,
            color: '#f6b0c5',
            path: '/users',
            bg: 'linear-gradient(135deg, #fce5f0, #fad1e0)'
        },
        {
            title: 'Journal Entry',
            icon: <FileTextOutlined />,
            color: '#b5a0d0',
            path: '/journal-entries',
            bg: 'linear-gradient(135deg, #ede5f5, #e5d5f0)'
        },
        {
            title: 'Chart of Accounts',
            icon: <BookOutlined />,
            color: '#8aa6c9',
            path: '/chart-of-accounts',
            bg: 'linear-gradient(135deg, #e5edf5, #d5e0f0)'
        },
        {
            title: 'Fee Collection',
            icon: <DollarOutlined />,
            color: '#c9a68a',
            path: '/fees',
            bg: 'linear-gradient(135deg, #f5e5d5, #f0d5c5)'
        }
    ];

    return (
        <div className="dashboard-container">
            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-text">
                    <h1>
                        👋 Welcome back, <span className="highlight">Admin!</span>
                    </h1>
                    <p>Here's what's happening with your education system today</p>
                </div>
                <div className="date-badge">
                    <CalendarOutlined />
                    <span>{dayjs().format('dddd, MMMM D, YYYY')}</span>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h2>✨ Quick Actions</h2>
                <Row gutter={[16, 16]}>
                    {quickActions.map((action, index) => (
                        <Col xs={24} sm={12} md={6} key={index}>
                            <Card
                                className="quick-action-card"
                                style={{ background: action.bg }}
                                onClick={() => navigate(action.path)}
                            >
                                <div className="quick-action-content">
                                    <div className="quick-action-icon" style={{ color: action.color }}>
                                        {action.icon}
                                    </div>
                                    <div className="quick-action-title">{action.title}</div>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} className="stats-row">
                <Col xs={24} sm={12} md={6}>
                    <Card className="stat-card student-card">
                        <Statistic
                            title={<span><TeamOutlined /> Total Students</span>}
                            value={stats.totalStudents}
                            valueStyle={{ color: '#8aa6c9', fontWeight: 600 }}
                            prefix={<span className="stat-emoji">👩‍🎓</span>}
                        />
                        <div className="stat-footer">
                            <Tag color="#8aa6c9">+12 this month</Tag>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card className="stat-card teacher-card">
                        <Statistic
                            title={<span><TeamOutlined /> Teachers</span>}
                            value={stats.totalTeachers}
                            valueStyle={{ color: '#f6b0c5', fontWeight: 600 }}
                            prefix={<span className="stat-emoji">👩‍🏫</span>}
                        />
                        <div className="stat-footer">
                            <Tag color="#f6b0c5">95% active</Tag>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card className="stat-card revenue-card">
                        <Statistic
                            title={<span><DollarOutlined /> Monthly Revenue</span>}
                            value={stats.totalRevenue}
                            precision={2}
                            valueStyle={{ color: '#b5a0d0', fontWeight: 600 }}
                            prefix="₨"
                        />
                        <div className="stat-footer">
                            <Tag color="#b5a0d0">↑ 12.5%</Tag>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card className="stat-card attendance-card">
                        <Statistic
                            title={<span><RiseOutlined /> Attendance Rate</span>}
                            value={stats.attendanceRate}
                            valueStyle={{ color: '#c9a68a', fontWeight: 600 }}
                            suffix="%"
                        />
                        <div className="stat-footer">
                            <Progress
                                percent={stats.attendanceRate}
                                showInfo={false}
                                strokeColor="#c9a68a"
                                trailColor="#f5e0e8"
                                size="small"
                            />
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Charts Section */}
            <Row gutter={[16, 16]} className="charts-row">
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <RiseOutlined style={{ color: '#f6b0c5' }} />
                                <span>Revenue Trend</span>
                            </Space>
                        }
                        className="chart-card"
                    >
                        <Line {...lineConfig} height={300} />
                    </Card>
                </Col>
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <TeamOutlined style={{ color: '#b5a0d0' }} />
                                <span>User Distribution</span>
                            </Space>
                        }
                        className="chart-card"
                    >
                        <Pie {...pieConfig} height={300} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} className="content-row">
                {/* Recent Activities */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <ClockCircleOutlined style={{ color: '#8aa6c9' }} />
                                <span>Recent Activities</span>
                            </Space>
                        }
                        className="activity-card"
                    >
                        <List
                            itemLayout="horizontal"
                            dataSource={recentActivities}
                            loading={loading}
                            renderItem={item => (
                                <List.Item className="activity-item">
                                    <List.Item.Meta
                                        avatar={
                                            <Avatar
                                                style={{
                                                    backgroundColor: '#f6b0c5',
                                                    color: '#7c5a6b',
                                                    fontWeight: 600
                                                }}
                                            >
                                                {item.avatar}
                                            </Avatar>
                                        }
                                        title={
                                            <Space>
                                                <span className="activity-user">{item.user}</span>
                                                <span className="activity-action">{item.action}</span>
                                                <Tag color="default" className="activity-target">
                                                    {item.target}
                                                </Tag>
                                            </Space>
                                        }
                                        description={
                                            <Space>
                                                {getActivityIcon(item.type)}
                                                <span className="activity-time">{item.time}</span>
                                            </Space>
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>

                {/* Upcoming Events & Notifications */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <CalendarOutlined style={{ color: '#c9a68a' }} />
                                <span>Upcoming Events</span>
                            </Space>
                        }
                        className="events-card"
                    >
                        <Timeline
                            items={upcomingEvents.map(event => ({
                                dot: getEventIcon(event.type),
                                children: (
                                    <div className="timeline-item">
                                        <div className="timeline-title">{event.title}</div>
                                        <div className="timeline-time">
                                            {dayjs(event.date).format('MMM D, h:mm A')}
                                            {event.attendees && (
                                                <Tag className="attendees-tag">
                                                    👥 {event.attendees} attendees
                                                </Tag>
                                            )}
                                        </div>
                                    </div>
                                ),
                                color: event.type === 'deadline' ? 'red' : 'blue'
                            }))}
                        />
                    </Card>

                    {/* Notifications */}
                    <Card
                        title={
                            <Space>
                                <BellOutlined style={{ color: '#e6a0b0' }} />
                                <span>Notifications</span>
                            </Space>
                        }
                        className="notifications-card"
                        style={{ marginTop: 16 }}
                    >
                        <List
                            dataSource={notifications}
                            renderItem={item => (
                                <List.Item className="notification-item">
                                    <List.Item.Meta
                                        avatar={
                                            <Badge
                                                status={item.type === 'warning' ? 'warning' :
                                                    item.type === 'success' ? 'success' : 'processing'}
                                            />
                                        }
                                        title={item.title}
                                        description={item.message}
                                    />
                                    <div className="notification-time">{item.time}</div>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Attendance Chart */}
            <Row gutter={[16, 16]}>
                <Col span={24}>
                    <Card
                        title={
                            <Space>
                                <RiseOutlined style={{ color: '#b5a0d0' }} />
                                <span>Class-wise Attendance</span>
                            </Space>
                        }
                        className="attendance-chart-card"
                    >
                        <Column {...columnConfig} height={300} />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;