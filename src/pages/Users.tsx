import React, { useState, useEffect } from 'react';
import {
    Table,
    Card,
    Button,
    Modal,
    Form,
    Input,
    Select,
    Space,
    message,
    Popconfirm,
    Tag,
    Avatar,
    Badge,
    Tooltip,
    Switch,
    ConfigProvider,
    theme
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    ExportOutlined,
    ImportOutlined,
    UserOutlined,
    MailOutlined,
    LockOutlined,
    TeamOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    StarOutlined,
    SafetyOutlined,
    MoonOutlined,
    SunOutlined
} from '@ant-design/icons';
import '../css/Users.css';
import type {User} from "../types/types.ts";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';
import { motion, AnimatePresence } from 'framer-motion';

const { Option } = Select;

// Role enum mapping
const Role = {
    ADMIN: 'Administrator',
    TEACHER: 'Teacher',
    STUDENT: 'Student',
    PARENT: 'Parent',
    ACCOUNTANT: 'Accountant',
    LIBRARIAN: 'Librarian'
};

// Role colors for tags
const RoleColors = {
    ADMIN: 'purple',
    TEACHER: 'blue',
    STUDENT: 'green',
    PARENT: 'orange',
    ACCOUNTANT: 'cyan',
    LIBRARIAN: 'magenta'
};

// Role icons
const RoleIcons = {
    ADMIN: '👑',
    TEACHER: '📚',
    STUDENT: '🎓',
    PARENT: '👪',
    ACCOUNTANT: '💰',
    LIBRARIAN: '📖'
};

// Theme configuration
const lightTheme = {
    primary: '#cc99aa',
    primaryLight: '#f5c6d8',
    primaryDark: '#b38094',
    background: '#fff5f7',
    surface: '#ffffff',
    textPrimary: '#7c5a6b',
    textSecondary: '#b597a6',
    border: '#f0e0e5',
    shadow: 'rgba(204, 153, 170, 0.1)',
    cardBg: '#ffffff',
    hoverBg: '#fff0f3',
};

const darkTheme = {
    primary: '#b38094',
    primaryLight: '#8e6b7c',
    primaryDark: '#d9aabb',
    background: '#1a1418',
    surface: '#2a1f24',
    textPrimary: '#f0d9e0',
    textSecondary: '#b597a6',
    border: '#3f2e35',
    shadow: 'rgba(0, 0, 0, 0.3)',
    cardBg: '#2a1f24',
    hoverBg: '#352a2f',
};

const UserForm: React.FC<UserFormProps> = ({ user, onSubmit }) => {
    const [form] = Form.useForm();
    const [showPassword, setShowPassword] = useState(false);
    const { isDarkMode } = useTheme();

    useEffect(() => {
        if (user) {
            form.setFieldsValue(user);
        }
    }, [user, form]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={onSubmit}
                initialValues={{ status: 'active' }}
            >
                <Form.Item
                    name="userName"
                    label={<span><UserOutlined style={{ color: isDarkMode ? darkTheme.primary : lightTheme.primary }} /> Username</span>}
                    rules={[
                        { required: true, message: 'Please enter username' },
                        { min: 3, message: 'Username must be at least 3 characters' },
                        { pattern: /^[a-zA-Z0-9_]+$/, message: 'Username can only contain letters, numbers, and underscores' }
                    ]}
                >
                    <Input
                        placeholder="Enter username"
                        prefix={<UserOutlined style={{ color: isDarkMode ? darkTheme.primaryLight : lightTheme.primaryLight }} />}
                        style={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                            color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                            borderColor: isDarkMode ? darkTheme.border : lightTheme.border,
                        }}
                    />
                </Form.Item>

                <Form.Item
                    name="email"
                    label={<span><MailOutlined style={{ color: isDarkMode ? darkTheme.primary : lightTheme.primary }} /> Email</span>}
                    rules={[
                        { required: true, message: 'Please enter email' },
                        { type: 'email', message: 'Please enter a valid email' }
                    ]}
                >
                    <Input
                        placeholder="Enter email address"
                        prefix={<MailOutlined style={{ color: isDarkMode ? darkTheme.primaryLight : lightTheme.primaryLight }} />}
                        style={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                            color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                            borderColor: isDarkMode ? darkTheme.border : lightTheme.border,
                        }}
                    />
                </Form.Item>

                <Form.Item
                    name="role"
                    label={<span><SafetyOutlined style={{ color: isDarkMode ? darkTheme.primary : lightTheme.primary }} /> Role</span>}
                    rules={[{ required: true, message: 'Please select a role' }]}
                >
                    <Select
                        placeholder="Select user role"
                        className={isDarkMode ? "dark-select" : "light-select"}
                        style={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                        }}
                        dropdownStyle={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                        }}
                    >
                        {Object.keys(Role).map(key => (
                            <Option key={key} value={key}>
                                <Space>
                                    <span className="role-emoji">{RoleIcons[key]}</span>
                                    {Role[key]}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="password"
                    label={<span><LockOutlined style={{ color: isDarkMode ? darkTheme.primary : lightTheme.primary }} /> Password</span>}
                    rules={[
                        { required: !user, message: 'Please enter password' },
                        { min: 6, message: 'Password must be at least 6 characters' }
                    ]}
                >
                    <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder={user ? 'Leave blank to keep current' : 'Enter password'}
                        prefix={<LockOutlined style={{ color: isDarkMode ? darkTheme.primaryLight : lightTheme.primaryLight }} />}
                        suffix={
                            <Button
                                type="text"
                                onClick={() => setShowPassword(!showPassword)}
                                icon={showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                                style={{ border: 'none', background: 'transparent' }}
                            />
                        }
                        style={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                            color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                            borderColor: isDarkMode ? darkTheme.border : lightTheme.border,
                        }}
                    />
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Status"
                >
                    <Select
                        className={isDarkMode ? "dark-select" : "light-select"}
                        style={{
                            backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                        }}
                    >
                        <Option value="active">Active</Option>
                        <Option value="inactive">Inactive</Option>
                        <Option value="suspended">Suspended</Option>
                    </Select>
                </Form.Item>

                <Form.Item className="modal-actions">
                    <Space style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Button
                            onClick={() => {}}
                            className="soft-button"
                            style={{
                                backgroundColor: isDarkMode ? darkTheme.surface : lightTheme.surface,
                                borderColor: isDarkMode ? darkTheme.border : lightTheme.border,
                                color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="primary-soft-button"
                            style={{
                                backgroundColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                                borderColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                            }}
                        >
                            {user ? 'Update User' : 'Create User'} ✨
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </motion.div>
    );
};

// Theme Context
const ThemeContext = React.createContext({
    isDarkMode: false,
    toggleTheme: () => {},
    colors: lightTheme
});

export const useTheme = () => React.useContext(ThemeContext);

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [viewModalVisible, setViewModalVisible] = useState<boolean>(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [viewingUser, setViewingUser] = useState<User | null>(null);
    const [searchText, setSearchText] = useState<string>("");
    const [roleFilter, setRoleFilter] = useState<string>("");
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
    const [form] = Form.useForm();

    const colors = isDarkMode ? darkTheme : lightTheme;

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        document.body.style.backgroundColor = !isDarkMode ? darkTheme.background : lightTheme.background;
    };

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const result = await fetch("http://localhost:8080/api/v1/user/get");
            if (!result.ok) throw new Error("Failed to get users! :(");
            const rawData = await result.json();
            const formattedData = rawData.map((user: any) => ({
                ...user,
                id: user._id,
                userId: user._id,
                status: user.status || 'active',
                lastActive: user.lastActive || new Date().toISOString()
            }));
            setUsers(formattedData);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Something went wrong!");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
        document.body.style.backgroundColor = colors.background;
    }, []);

    const handleAdd = () => {
        setEditingUser(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (user: User) => {
        setEditingUser(user);
        form.setFieldsValue(user);
        setModalVisible(true);
    };

    const handleView = (user: User) => {
        setViewingUser(user);
        setViewModalVisible(true);
    };

    const handleDelete = async (userId: string) => {
        try {
            setUsers(users.filter(user => user.userId !== userId));
            toast.success('User deleted successfully');
        } catch (error) {
            toast.error('Failed to delete user');
        }
    };

    const handleSubmit = async (values: any) => {
        try {
            if (editingUser) {
                // Update existing user
                const res = await fetch(`http://localhost:8080/api/v1/user/${editingUser._id}`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });
                if (!res.ok) throw new Error("Failed to update user!");

                await Swal.fire({
                    icon: "success",
                    title: "User updated!",
                    text: `${values.userName} was updated successfully :) ✅.`,
                    background: isDarkMode ? darkTheme.surface : lightTheme.surface,
                    color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                    iconColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                    confirmButtonColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                });
            } else {
                // Create new user
                const res = await fetch("http://localhost:8080/api/v1/user/save", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });
                if (!res.ok) throw new Error("Failed to create user!");

                await Swal.fire({
                    icon: "success",
                    title: "User created!",
                    text: `${values.userName} was created successfully :) ✅.`,
                    background: isDarkMode ? darkTheme.surface : lightTheme.surface,
                    color: isDarkMode ? darkTheme.textPrimary : lightTheme.textPrimary,
                    iconColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                    confirmButtonColor: isDarkMode ? darkTheme.primary : lightTheme.primary,
                });
            }

            setModalVisible(false);
            fetchUsers();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Something went wrong!");
        }
    };

    const handleStatusChange = async (userId: string, newStatus: string) => {
        try {
            const updatedUsers = users.map(user =>
                user.userId === userId ? { ...user, status: newStatus } : user
            );
            setUsers(updatedUsers);
            toast.success(`User status updated to ${newStatus}`);
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const getRoleTag = (role: string) => {
        const emoji = RoleIcons[role] || '👤';
        return (
            <Tag color={RoleColors[role]} className="role-tag">
                <span className="role-emoji">{emoji}</span>
                {Role[role]}
            </Tag>
        );
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            active: <Badge status="success" text="Active" className="status-badge" />,
            inactive: <Badge status="default" text="Inactive" className="status-badge" />,
            suspended: <Badge status="error" text="Suspended" className="status-badge" />
        };
        return badges[status] || <Badge status="default" text={status} />;
    };

    const getInitials = (name: string) => {
        return name?.charAt(0).toUpperCase() || '?';
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = searchText ? (
            user.userName?.toLowerCase().includes(searchText.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchText.toLowerCase()) ||
            Role[user.role]?.toLowerCase().includes(searchText.toLowerCase())
        ) : true;
        const matchesRole = roleFilter ? user.role === roleFilter : true;
        return matchesSearch && matchesRole;
    });

    const columns = [
        {
            title: 'User',
            key: 'user',
            render: (_: any, record: User) => (
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Space>
                        <Avatar
                            style={{
                                backgroundColor: RoleColors[record.role],
                                verticalAlign: 'middle',
                                cursor: 'pointer',
                                boxShadow: `0 2px 8px ${colors.shadow}`
                            }}
                            onClick={() => handleView(record)}
                            className="user-avatar"
                        >
                            {getInitials(record.userName)}
                        </Avatar>
                        <div style={{ marginLeft: 8 }}>
                            <div style={{ fontWeight: 600, color: colors.textPrimary }}>
                                {record.userName}
                                {record.role === 'ADMIN' && (
                                    <StarOutlined style={{ color: colors.primary, marginLeft: 8 }} />
                                )}
                            </div>
                            <div style={{ fontSize: 12, color: colors.textSecondary }}>{record.email}</div>
                        </div>
                    </Space>
                </motion.div>
            ),
            sorter: (a: User, b: User) => a.userName.localeCompare(b.userName)
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role: string) => getRoleTag(role),
            filters: Object.keys(Role).map(key => ({
                text: Role[key],
                value: key
            })),
            onFilter: (value: any, record: User) => record.role === value
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => getStatusBadge(status),
            filters: [
                { text: 'Active', value: 'active' },
                { text: 'Inactive', value: 'inactive' },
                { text: 'Suspended', value: 'suspended' }
            ],
            onFilter: (value: any, record: User) => record.status === value
        },
        {
            title: 'Last Active',
            key: 'lastActive',
            render: (_: any, record: User) => {
                const date = new Date(record.lastActive || Date.now());
                const now = new Date();
                const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

                let timeAgo;
                if (diffHours < 1) timeAgo = 'Just now';
                else if (diffHours < 24) timeAgo = `${diffHours} hours ago`;
                else timeAgo = `${Math.floor(diffHours / 24)} days ago`;

                return (
                    <Tooltip title={date.toLocaleString()}>
                        <span style={{ color: colors.textSecondary }}>{timeAgo}</span>
                    </Tooltip>
                );
            },
            sorter: (a: User, b: User) => new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime()
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: User) => (
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Space size="middle">
                        <Button
                            type="text"
                            icon={<EyeOutlined />}
                            onClick={() => handleView(record)}
                            className="action-btn view"
                            title="View Details"
                            style={{ color: colors.textSecondary }}
                        />
                        <Button
                            type="text"
                            icon={<EditOutlined />}
                            onClick={() => handleEdit(record)}
                            className="action-btn edit"
                            title="Edit User"
                            style={{ color: colors.primary }}
                        />
                        <Popconfirm
                            title="Are you sure you want to delete this user?"
                            onConfirm={() => handleDelete(record.userId)}
                            okText="Yes"
                            cancelText="No"
                            okButtonProps={{
                                style: {
                                    backgroundColor: colors.primary,
                                    borderColor: colors.primary
                                }
                            }}
                        >
                            <Button
                                type="text"
                                icon={<DeleteOutlined />}
                                className="action-btn delete"
                                title="Delete User"
                                style={{ color: '#ff4d4f' }}
                            />
                        </Popconfirm>
                    </Space>
                </motion.div>
            )
        }
    ];

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
            <ConfigProvider
                theme={{
                    algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
                    token: {
                        colorPrimary: colors.primary,
                        colorBgContainer: colors.surface,
                        colorText: colors.textPrimary,
                        colorTextSecondary: colors.textSecondary,
                        colorBorder: colors.border,
                    },
                }}
            >
                <motion.div
                    className="users-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        backgroundColor: colors.background,
                        minHeight: '100vh',
                        padding: '24px'
                    }}
                >
                    <Card
                        title={
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <Space>
                                    <TeamOutlined style={{ fontSize: 24, color: colors.primary }} />
                                    <span style={{ color: colors.textPrimary }}>User Management</span>
                                    <Tag color={isDarkMode ? 'default' : 'purple'} className="total-users-tag">
                                        {filteredUsers.length} Users
                                    </Tag>
                                </Space>
                            </motion.div>
                        }
                        extra={
                            <motion.div
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <Space wrap>
                                    <Button
                                        icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                                        onClick={toggleTheme}
                                        className="theme-toggle"
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    >
                                        {isDarkMode ? 'Light' : 'Dark'}
                                    </Button>
                                    <Input
                                        placeholder="🔍 Search users..."
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        className="search-input"
                                        allowClear
                                        prefix={<UserOutlined style={{ color: colors.primary }} />}
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    />
                                    <Select
                                        placeholder="Filter by role"
                                        value={roleFilter}
                                        onChange={setRoleFilter}
                                        className="filter-select"
                                        allowClear
                                        suffixIcon={<SafetyOutlined style={{ color: colors.primary }} />}
                                        style={{
                                            backgroundColor: colors.surface,
                                            minWidth: 150
                                        }}
                                        dropdownStyle={{
                                            backgroundColor: colors.surface
                                        }}
                                    >
                                        {Object.keys(Role).map(key => (
                                            <Option key={key} value={key}>
                                                <Space>
                                                    <span>{RoleIcons[key]}</span>
                                                    {Role[key]}
                                                </Space>
                                            </Option>
                                        ))}
                                    </Select>
                                    <Button
                                        icon={<ImportOutlined />}
                                        onClick={() => message.info('Import feature coming soon')}
                                        className="soft-button"
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    >
                                        Import
                                    </Button>
                                    <Button
                                        icon={<ExportOutlined />}
                                        onClick={() => message.info('Export feature coming soon')}
                                        className="soft-button"
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    >
                                        Export
                                    </Button>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Button
                                            type="primary"
                                            icon={<PlusOutlined />}
                                            onClick={handleAdd}
                                            className="primary-soft-button"
                                            style={{
                                                backgroundColor: colors.primary,
                                                borderColor: colors.primary
                                            }}
                                        >
                                            Add User
                                        </Button>
                                    </motion.div>
                                </Space>
                            </motion.div>
                        }
                        style={{
                            backgroundColor: colors.surface,
                            borderColor: colors.border,
                            borderRadius: '12px',
                            boxShadow: `0 4px 12px ${colors.shadow}`
                        }}
                    >
                        <Table
                            columns={columns}
                            dataSource={filteredUsers}
                            rowKey="userId"
                            loading={loading}
                            pagination={{
                                pageSize: 10,
                                showSizeChanger: true,
                                showTotal: (total) => (
                                    <span style={{ color: colors.textSecondary }}>
                                        ✨ {total} user{total !== 1 ? 's' : ''} total
                                    </span>
                                ),
                                className: "soft-pagination"
                            }}
                            className="users-table"
                            style={{
                                color: colors.textPrimary
                            }}
                        />
                    </Card>

                    {/* Add/Edit Modal */}
                    <Modal
                        title={
                            <motion.div
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                            >
                                <Space>
                                    {editingUser ? '✏️ Edit User' : '✨ Add New User'}
                                    {!editingUser && (
                                        <span style={{ fontSize: 14, color: colors.textSecondary }}>
                                            Create a new user account
                                        </span>
                                    )}
                                </Space>
                            </motion.div>
                        }
                        open={modalVisible}
                        onCancel={() => setModalVisible(false)}
                        footer={null}
                        width={550}
                        className="soft-modal"
                        style={{
                            backgroundColor: colors.surface
                        }}
                    >
                        <UserForm
                            user={editingUser}
                            onSubmit={handleSubmit}
                        />
                    </Modal>

                    {/* View User Modal */}
                    <Modal
                        title={
                            <Space>
                                <span className="modal-title-icon">👤</span>
                                <span style={{ color: colors.textPrimary }}>User Profile</span>
                            </Space>
                        }
                        open={viewModalVisible}
                        onCancel={() => setViewModalVisible(false)}
                        footer={[
                            <Button
                                key="close"
                                onClick={() => setViewModalVisible(false)}
                                className="soft-button"
                                style={{
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                    color: colors.textPrimary
                                }}
                            >
                                Close
                            </Button>,
                            <Button
                                key="edit"
                                type="primary"
                                onClick={() => {
                                    setViewModalVisible(false);
                                    handleEdit(viewingUser!);
                                }}
                                className="primary-soft-button"
                                style={{
                                    backgroundColor: colors.primary,
                                    borderColor: colors.primary
                                }}
                            >
                                Edit User
                            </Button>
                        ]}
                        width={600}
                        className="soft-modal"
                        style={{
                            backgroundColor: colors.surface
                        }}
                    >
                        <AnimatePresence mode="wait">
                            {viewingUser && (
                                <motion.div
                                    key={viewingUser.userId}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="user-profile"
                                >
                                    <div className="profile-header">
                                        <Avatar
                                            size={80}
                                            style={{
                                                backgroundColor: RoleColors[viewingUser.role],
                                                fontSize: 32,
                                                boxShadow: `0 4px 12px ${colors.shadow}`
                                            }}
                                            className="profile-avatar"
                                        >
                                            {getInitials(viewingUser.userName)}
                                        </Avatar>
                                        <div className="profile-title">
                                            <h2 style={{ color: colors.textPrimary }}>{viewingUser.userName}</h2>
                                            <div className="profile-role-badge">
                                                {getRoleTag(viewingUser.role)}
                                            </div>
                                            <div className="profile-status">
                                                {getStatusBadge(viewingUser.status)}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="profile-details">
                                        <div className="detail-section">
                                            <h3 style={{ color: colors.textPrimary }}>Contact Information</h3>
                                            <div className="detail-grid">
                                                <div className="detail-item">
                                                    <MailOutlined className="detail-icon" style={{ color: colors.primary }} />
                                                    <div>
                                                        <label style={{ color: colors.textSecondary }}>Email</label>
                                                        <span style={{ color: colors.textPrimary }}>{viewingUser.email}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="detail-section">
                                            <h3 style={{ color: colors.textPrimary }}>Account Activity</h3>
                                            <div className="detail-grid">
                                                <div className="detail-item">
                                                    <span className="detail-icon">🕐</span>
                                                    <div>
                                                        <label style={{ color: colors.textSecondary }}>Last Active</label>
                                                        <span style={{ color: colors.textPrimary }}>
                                                            {new Date(viewingUser.lastActive || Date.now()).toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="detail-item">
                                                    <span className="detail-icon">📅</span>
                                                    <div>
                                                        <label style={{ color: colors.textSecondary }}>Member Since</label>
                                                        <span style={{ color: colors.textPrimary }}>
                                                            {new Date().toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="profile-actions">
                                            <Switch
                                                checked={viewingUser.status === 'active'}
                                                onChange={(checked) => {
                                                    handleStatusChange(
                                                        viewingUser.userId,
                                                        checked ? 'active' : 'inactive'
                                                    );
                                                    setViewingUser({
                                                        ...viewingUser,
                                                        status: checked ? 'active' : 'inactive'
                                                    });
                                                }}
                                                checkedChildren="Active"
                                                unCheckedChildren="Inactive"
                                                className="status-switch"
                                                style={{
                                                    backgroundColor: viewingUser.status === 'active' ? colors.primary : undefined
                                                }}
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Modal>
                </motion.div>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default Users;