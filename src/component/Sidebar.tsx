import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Layout,
    Menu,
    Avatar,
    Badge,
    Dropdown,
    Typography,
    Tooltip,
    Button,
    Input
} from 'antd';
import {
    DashboardOutlined,
    UserOutlined,
    FileTextOutlined,
    ShoppingOutlined,
    BookOutlined,
    DollarOutlined,
    SettingOutlined,
    LogoutOutlined,
    BellOutlined,
    QuestionCircleOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    TeamOutlined,
    RiseOutlined,
    CalendarOutlined,
    HeartOutlined
} from '@ant-design/icons';
import '../css/Sidebar.css';

const { Sider } = Layout;
const { Text } = Typography;

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    // Get current user from context/props - mock for now
    const currentUser = {
        name: 'Sarah Johnson',
        role: 'Administrator',
        avatar: 'SJ',
        notifications: 3
    };

    const menuItems = [
        {
            key: '/',
            icon: <DashboardOutlined />,
            label: <Link to="/">Dashboard</Link>,
            title: 'Dashboard',
            emoji: '✨',
            color: '#f6b0c5'
        },
        {
            key: '/users',
            icon: <TeamOutlined />,
            label: <Link to="/users">Users</Link>,
            title: 'User Management',
            emoji: '👥',
            color: '#8aa6c9',
            children: [
                {
                    key: '/users?role=students',
                    label: <Link to="/users?role=students">Students</Link>,
                    icon: '🎓',
                },
                {
                    key: '/users?role=teachers',
                    label: <Link to="/users?role=teachers">Teachers</Link>,
                    icon: '👩‍🏫',
                },
                {
                    key: '/users?role=staff',
                    label: <Link to="/users?role=staff">Staff</Link>,
                    icon: '👔',
                }
            ]
        },
        {
            key: '/chart-of-accounts',
            icon: <BookOutlined />,
            label: <Link to="/chart-of-accounts">Chart of Accounts</Link>,
            title: 'Chart of Accounts',
            emoji: '📚',
            color: '#b5a0d0'
        },
        {
            key: '/journal-entries',
            icon: <FileTextOutlined />,
            label: <Link to="/journal-entries">Journal Entries</Link>,
            title: 'Journal Entries',
            emoji: '📝',
            color: '#c9a68a'
        },
        {
            key: '/invoices',
            icon: <DollarOutlined />,
            label: <Link to="/invoices">Invoices</Link>,
            title: 'Invoices & Billing',
            emoji: '💰',
            color: '#e6a0b0',
            badge: 5
        },
        {
            key: '/purchase-orders',
            icon: <ShoppingOutlined />,
            label: <Link to="/purchase-orders">Purchase Orders</Link>,
            title: 'Purchase Orders',
            emoji: '🛍️',
            color: '#9fb8ad'
        },
        {
            key: '/reports',
            icon: <RiseOutlined />,
            label: 'Reports',
            title: 'Financial Reports',
            emoji: '📊',
            color: '#d9a0b5',
            children: [
                {
                    key: '/reports/profit-loss',
                    label: <Link to="/reports/profit-loss">Profit & Loss</Link>,
                    icon: '📈',
                },
                {
                    key: '/reports/balance-sheet',
                    label: <Link to="/reports/balance-sheet">Balance Sheet</Link>,
                    icon: '📑',
                },
                {
                    key: '/reports/trial-balance',
                    label: <Link to="/reports/trial-balance">Trial Balance</Link>,
                    icon: '⚖️',
                }
            ]
        },
        {
            key: '/calendar',
            icon: <CalendarOutlined />,
            label: <Link to="/calendar">Calendar</Link>,
            title: 'Academic Calendar',
            emoji: '📅',
            color: '#f3b9b9'
        }
    ];

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'My Profile',
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: 'Settings',
        },
        {
            key: 'help',
            icon: <QuestionCircleOutlined />,
            label: 'Help & Support',
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            danger: true,
        },
    ];

    // Get current selected key based on location
    const getSelectedKey = () => {
        const path = location.pathname;
        if (path === '/') return '/';

        // Handle subpaths
        for (const item of menuItems) {
            if (item.children) {
                for (const child of item.children) {
                    if (path === child.key.split('?')[0]) {
                        return item.key;
                    }
                }
            }
        }
        return path;
    };

    const toggleSidebar = () => {
        setCollapsed(!collapsed);
    };

    return (
        <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            width={280}
            className="cute-sidebar"
            theme="light"
            trigger={null}
        >
            {/* Logo Section */}
            <div className="sidebar-header">
                {!collapsed ? (
                    <div className="logo-container">
                        <div className="logo-icon">
                            <HeartOutlined />
                        </div>
                        <div className="logo-text">
                            <span className="logo-title">EduERP</span>
                            <span className="logo-subtitle">Education Management</span>
                        </div>
                    </div>
                ) : (
                    <Tooltip title="EduERP" placement="right">
                        <div className="logo-icon collapsed">
                            <HeartOutlined />
                        </div>
                    </Tooltip>
                )}

                <Button
                    type="text"
                    onClick={toggleSidebar}
                    className="toggle-btn"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                />
            </div>

            {/* User Profile Section */}
            <div className="user-profile-section">
                <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
                    <div className="user-profile">
                        <Badge count={currentUser.notifications} offset={[-5, 5]}>
                            <Avatar
                                size={collapsed ? 40 : 48}
                                className="user-avatar"
                                style={{ backgroundColor: '#f6b0c5', color: '#7c5a6b' }}
                            >
                                {currentUser.avatar}
                            </Avatar>
                        </Badge>

                        {!collapsed && (
                            <div className="user-info">
                                <Text strong className="user-name">{currentUser.name}</Text>
                                <Text type="secondary" className="user-role">
                                    <Badge status="success" />
                                    {currentUser.role}
                                </Text>
                            </div>
                        )}
                    </div>
                </Dropdown>

                {!collapsed && (
                    <div className="user-actions">
                        <Tooltip title="Notifications">
                            <Badge count={currentUser.notifications} size="small">
                                <Button
                                    type="text"
                                    icon={<BellOutlined />}
                                    className="action-icon"
                                />
                            </Badge>
                        </Tooltip>
                        <Tooltip title="Settings">
                            <Button
                                type="text"
                                icon={<SettingOutlined />}
                                className="action-icon"
                            />
                        </Tooltip>
                    </div>
                )}
            </div>

            {/* Search Bar - optional, can be added */}
            {!collapsed && (
                <div className="sidebar-search">
                    <Input
                        placeholder="🔍 Search menu..."
                        className="search-input"
                        bordered={false}
                    />
                </div>
            )}

            {/* Main Menu */}
            <Menu
                mode="inline"
                selectedKeys={[getSelectedKey()]}
                defaultOpenKeys={['/users', '/reports']}
                className="sidebar-menu"
                items={menuItems.map(item => ({
                    key: item.key,
                    icon: collapsed ? (
                        <Tooltip title={item.title} placement="right">
                            <span className="menu-icon-wrapper" style={{ color: item.color }}>
                                {item.emoji || item.icon}
                            </span>
                        </Tooltip>
                    ) : (
                        <span className="menu-icon-wrapper" style={{ color: item.color }}>
                            {item.emoji || item.icon}
                        </span>
                    ),
                    label: !collapsed && (
                        <div className="menu-label">
                            <span>{item.label}</span>
                            {item.badge && (
                                <Badge count={item.badge} size="small" className="menu-badge" />
                            )}
                        </div>
                    ),
                    children: item.children?.map(child => ({
                        key: child.key,
                        icon: <span className="child-icon">{child.icon}</span>,
                        label: child.label,
                    })),
                }))}
            />

            {/* Footer Section */}
            {!collapsed && (
                <div className="sidebar-footer">
                    <div className="footer-content">
                        <div className="system-status">
                            <Badge status="success" />
                            <span className="status-text">System Online</span>
                        </div>
                        <div className="version-info">
                            <span className="version">v2.0.0</span>
                            <Tooltip title="Help & Support">
                                <QuestionCircleOutlined className="help-icon" />
                            </Tooltip>
                        </div>
                    </div>
                </div>
            )}

            {/* Collapsed Footer */}
            {collapsed && (
                <div className="sidebar-footer-collapsed">
                    <Tooltip title="Help & Support" placement="right">
                        <QuestionCircleOutlined className="help-icon" />
                    </Tooltip>
                </div>
            )}
        </Sider>
    );
};

export default Sidebar;