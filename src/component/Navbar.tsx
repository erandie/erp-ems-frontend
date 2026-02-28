import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Breadcrumb,
    Button,
    Space,
    Avatar,
    Badge,
    Dropdown,
    Input,
    Tooltip,
    Tag
} from 'antd';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    BellOutlined,
    MessageOutlined,
    SearchOutlined,
    UserOutlined,
    SettingOutlined,
    LogoutOutlined,
    QuestionCircleOutlined,
    FullscreenOutlined,
    FullscreenExitOutlined,
    MoonOutlined,
    SunOutlined,
    HeartOutlined,
    StarOutlined
} from '@ant-design/icons';
import '../css/Navbar.css';

const Navbar = ({ collapsed, setCollapsed }) => {
    const [searchVisible, setSearchVisible] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [theme, setTheme] = useState('light');
    const location = useLocation();

    // Mock data - replace with actual data from context/state
    const notifications = [
        {
            id: 1,
            title: 'New Journal Entry',
            message: 'JE-2024-005 needs approval',
            time: '5 minutes ago',
            type: 'warning',
            read: false
        },
        {
            id: 2,
            title: 'Fee Payment Received',
            message: 'Payment of $500 from John Doe',
            time: '15 minutes ago',
            type: 'success',
            read: false
        },
        {
            id: 3,
            title: 'New User Registered',
            message: 'Sarah Smith created an account',
            time: '1 hour ago',
            type: 'info',
            read: true
        },
        {
            id: 4,
            title: 'System Update',
            message: 'Maintenance scheduled tonight',
            time: '2 hours ago',
            type: 'default',
            read: true
        }
    ];

    const messages = [
        {
            id: 1,
            from: 'Dr. Williams',
            message: 'Regarding the budget meeting...',
            time: '10 minutes ago',
            avatar: 'DW',
            unread: true
        },
        {
            id: 2,
            from: 'Prof. Johnson',
            message: 'Student grades are ready for review',
            time: '25 minutes ago',
            avatar: 'PJ',
            unread: true
        },
        {
            id: 3,
            from: 'Finance Dept',
            message: 'Monthly reports generated',
            time: '1 hour ago',
            avatar: 'FD',
            unread: false
        }
    ];

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: <Link to="/profile">My Profile</Link>,
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: <Link to="/settings">Settings</Link>,
        },
        {
            type: 'divider',
        },
        {
            key: 'help',
            icon: <QuestionCircleOutlined />,
            label: 'Help & Support',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            danger: true,
        },
    ];

    const notificationMenu = (
        <div className="notification-dropdown">
            <div className="notification-header">
                <span className="notification-title">Notifications</span>
                <Badge count={notifications.filter(n => !n.read).length} />
            </div>
            <div className="notification-list">
                {notifications.map(notification => (
                    <div key={notification.id} className={`notification-item ${!notification.read ? 'unread' : ''}`}>
                        <div className="notification-content">
                            <Badge status={notification.type} />
                            <div className="notification-details">
                                <span className="notification-item-title">{notification.title}</span>
                                <span className="notification-message">{notification.message}</span>
                                <span className="notification-time">{notification.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="notification-footer">
                <Button type="link" className="view-all-btn">View All Notifications</Button>
            </div>
        </div>
    );

    const messageMenu = (
        <div className="message-dropdown">
            <div className="message-header">
                <span className="message-title">Messages</span>
                <Badge count={messages.filter(m => m.unread).length} />
            </div>
            <div className="message-list">
                {messages.map(message => (
                    <div key={message.id} className={`message-item ${message.unread ? 'unread' : ''}`}>
                        <Avatar className="message-avatar" style={{ backgroundColor: '#f6b0c5' }}>
                            {message.avatar}
                        </Avatar>
                        <div className="message-details">
                            <span className="message-from">{message.from}</span>
                            <span className="message-preview">{message.message}</span>
                            <span className="message-time">{message.time}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="message-footer">
                <Button type="link" className="view-all-btn">View All Messages</Button>
            </div>
        </div>
    );

    // Generate breadcrumb items based on current path
    const getBreadcrumbItems = () => {
        const pathSnippets = location.pathname.split('/').filter(i => i);
        const items = [
            {
                title: <Link to="/" className="breadcrumb-home">
                    <HeartOutlined /> Home
                </Link>,
            }
        ];

        let url = '';
        pathSnippets.forEach((snippet, index) => {
            url += `/${snippet}`;
            const title = snippet.split('-').map(word =>
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ');

            items.push({
                title: index === pathSnippets.length - 1 ? (
                    <span className="breadcrumb-current">{title}</span>
                ) : (
                    <Link to={url}>{title}</Link>
                ),
            });
        });

        return items;
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setFullscreen(false);
            }
        }
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.body.setAttribute('data-theme', newTheme);
    };

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/') return 'Dashboard';
        const title = path.split('/').pop().split('-').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        return title;
    };

    return (
        <div className="cute-navbar">
            <div className="navbar-left">
                <Button
                    type="text"
                    onClick={() => setCollapsed(!collapsed)}
                    className="collapse-btn"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                />

                <div className="page-indicator">
                    <span className="page-emoji">
                        {location.pathname === '/' && '✨'}
                        {location.pathname.includes('users') && '👥'}
                        {location.pathname.includes('journal') && '📝'}
                        {location.pathname.includes('chart') && '📚'}
                        {location.pathname.includes('invoice') && '💰'}
                        {location.pathname.includes('purchase') && '🛍️'}
                    </span>
                    <span className="page-title">{getPageTitle()}</span>
                </div>

                <Breadcrumb
                    items={getBreadcrumbItems()}
                    className="navbar-breadcrumb"
                    separator="›"
                />
            </div>

            <div className="navbar-right">
                <div className={`search-container ${searchVisible ? 'visible' : ''}`}>
                    {searchVisible && (
                        <Input
                            placeholder="🔍 Search anything..."
                            className="navbar-search"
                            autoFocus
                            onBlur={() => setSearchVisible(false)}
                            prefix={<SearchOutlined style={{ color: '#cc99aa' }} />}
                        />
                    )}
                    <Tooltip title="Search">
                        <Button
                            type="text"
                            icon={<SearchOutlined />}
                            onClick={() => setSearchVisible(!searchVisible)}
                            className="navbar-icon-btn"
                        />
                    </Tooltip>
                </div>

                <Tooltip title={fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}>
                    <Button
                        type="text"
                        icon={fullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
                        onClick={toggleFullscreen}
                        className="navbar-icon-btn"
                    />
                </Tooltip>

                <Tooltip title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}>
                    <Button
                        type="text"
                        icon={theme === 'light' ? <MoonOutlined /> : <SunOutlined />}
                        onClick={toggleTheme}
                        className="navbar-icon-btn"
                    />
                </Tooltip>

                <Dropdown
                    overlay={notificationMenu}
                    trigger={['click']}
                    placement="bottomRight"
                    arrow
                >
                    <Badge count={notifications.filter(n => !n.read).length} className="notification-badge">
                        <Button
                            type="text"
                            icon={<BellOutlined />}
                            className="navbar-icon-btn"
                        />
                    </Badge>
                </Dropdown>

                <Dropdown
                    overlay={messageMenu}
                    trigger={['click']}
                    placement="bottomRight"
                    arrow
                >
                    <Badge count={messages.filter(m => m.unread).length} className="message-badge">
                        <Button
                            type="text"
                            icon={<MessageOutlined />}
                            className="navbar-icon-btn"
                        />
                    </Badge>
                </Dropdown>

                <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
                    <div className="user-profile-mini">
                        <Avatar
                            size={36}
                            className="user-avatar-mini"
                            style={{ backgroundColor: '#f6b0c5', cursor: 'pointer' }}
                        >
                            SJ
                        </Avatar>
                        <div className="user-info-mini">
                            <span className="user-name-mini">Sarah Johnson</span>
                            <Tag color="success" className="user-role-tag">Admin</Tag>
                        </div>
                    </div>
                </Dropdown>

                <div className="navbar-divider"></div>

                <div className="welcome-message">
                    <Tooltip title="Your personal assistant">
                        <span className="welcome-text">
                            <StarOutlined className="welcome-star" />
                            Have a great day!
                        </span>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
};

export default Navbar;