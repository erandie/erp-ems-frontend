import React, { useState, useEffect, createContext, useContext } from 'react';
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
    Tooltip,
    ConfigProvider,
    theme
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    ExportOutlined,
    ImportOutlined,
    MoonOutlined,
    SunOutlined,
    DollarOutlined,
    BankOutlined,
    FundOutlined,
    CalculatorOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import '../css/ChartOfAccounts.css';
import toast from "react-hot-toast";

const { Option } = Select;

// Account type enum mapping with icons and colors
const AccountType = {
    ASSET: { label: 'Asset', icon: '💰', color: '#3b82f6' },
    LIABILITY: { label: 'Liability', icon: '💳', color: '#f59e0b' },
    INCOME: { label: 'Income', icon: '📈', color: '#10b981' },
    EXPENSE: { label: 'Expense', icon: '💸', color: '#ef4444' }
};

// Theme configuration
const lightTheme = {
    primary: '#3b82f6',
    primaryLight: '#93c5fd',
    primaryDark: '#1d4ed8',
    background: '#f8fafc',
    surface: '#ffffff',
    textPrimary: '#1e293b',
    textSecondary: '#64748b',
    border: '#e2e8f0',
    shadow: 'rgba(0, 0, 0, 0.1)',
    cardBg: '#ffffff',
    hoverBg: '#f1f5f9',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6'
};

const darkTheme = {
    primary: '#60a5fa',
    primaryLight: '#3b82f6',
    primaryDark: '#93c5fd',
    background: '#0f172a',
    surface: '#1e293b',
    textPrimary: '#f1f5f9',
    textSecondary: '#94a3b8',
    border: '#334155',
    shadow: 'rgba(0, 0, 0, 0.3)',
    cardBg: '#1e293b',
    hoverBg: '#2d3a4f',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
    info: '#60a5fa'
};

// Theme Context
const ThemeContext = createContext({
    isDarkMode: false,
    toggleTheme: () => {},
    colors: lightTheme
});

export const useTheme = () => useContext(ThemeContext);

const ChartOfAccounts = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingAccount, setEditingAccount] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [accountTypeFilter, setAccountTypeFilter] = useState("");
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [form] = Form.useForm();

    const colors = isDarkMode ? darkTheme : lightTheme;

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        document.body.style.backgroundColor = !isDarkMode ? darkTheme.background : lightTheme.background;
    };

    const fetchAccounts = async () => {
        try {
            setLoading(true);
            const result = await fetch("http://localhost:8080/api/v1/accounts/get");
            if (!result.ok) throw new Error("Failed to get accounts! :(");
            const rawData = await result.json();
            const formattedData = rawData.map((account) => ({
                ...account,
                id: account._id,
                accountId: account._id,
                accountCode: account.accountCode,
                accountName: account.accountName,
                accountType: account.accountType,
                balance: account.balance || 0,
                createdAt: account.createdAt || new Date().toISOString()
            }));
            setAccounts(formattedData);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAccounts();
        document.body.style.backgroundColor = colors.background;
    }, [colors.background]); // Added dependency

    const handleAdd = () => {
        setEditingAccount(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingAccount(record);
        form.setFieldsValue({
            accountCode: record.accountCode,
            accountName: record.accountName,
            accountType: record.accountType,
            balance: record.balance
        });
        setModalVisible(true);
    };

    const handleDelete = async (accountId) => {
        try {
            // Replace with actual API call
            // const res = await fetch(`http://localhost:8080/api/v1/accounts/${accountId}`, {
            //     method: "DELETE"
            // });

            setAccounts(accounts.filter(acc => acc.accountId !== accountId));

            await Swal.fire({
                icon: "success",
                title: "Account deleted!",
                text: "The account was deleted successfully.",
                background: colors.surface,
                color: colors.textPrimary,
                iconColor: colors.primary,
                confirmButtonColor: colors.primary,
            });
        } catch (error) {
            toast.error('Failed to delete account');
        }
    };

    const handleSubmit = async (values) => {
        try {
            const loadingToast = toast.loading(editingAccount ? 'Updating...' : 'Creating...');

            if (editingAccount) {
                // Update existing account
                const res = await fetch(`http://localhost:8080/api/v1/accounts/${editingAccount._id}`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });

                toast.dismiss(loadingToast);

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.msg || 'Failed to update account');
                }

                const response = await res.json();
                console.log('Update response:', response);

                if (response.code === 200 || response.code === 201) {
                    await fetchAccounts();
                    toast.success(response.msg || 'Account updated successfully!');
                } else {
                    throw new Error(response.msg || 'Update failed');
                }

            } else {
                // Add new account
                const res = await fetch("http://localhost:8080/api/v1/accounts/save", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });

                toast.dismiss(loadingToast);

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.msg || 'Failed to create account');
                }

                const response = await res.json();
                console.log('Create response:', response);

                if (response.code === 201) {
                    await fetchAccounts();
                    toast.success(response.msg || 'Account created successfully!');
                } else {
                    throw new Error(response.msg || 'Creation failed');
                }
            }

            setModalVisible(false);
            form.resetFields();

        } catch (error) {
            console.error('Submit error:', error);
            toast.error(error.message || 'Failed to save account');
        }
    };

    const getAccountTypeTag = (type) => {
        const accountInfo = AccountType[type] || { label: type, icon: '📋', color: colors.textSecondary };
        return (
            <Tag
                color={isDarkMode ? 'default' : accountInfo.color}
                style={{
                    backgroundColor: isDarkMode ? colors.surface : `${accountInfo.color}20`,
                    color: isDarkMode ? accountInfo.color : accountInfo.color,
                    borderColor: isDarkMode ? accountInfo.color : 'transparent',
                    padding: '4px 8px',
                    borderRadius: '6px'
                }}
            >
                <span style={{ marginRight: 4 }}>{accountInfo.icon}</span>
                {accountInfo.label}
            </Tag>
        );
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2
        }).format(amount || 0);
    };

    const filteredAccounts = accounts.filter(account => {
        const matchesSearch = searchText ? (
            account.accountName?.toLowerCase().includes(searchText.toLowerCase()) ||
            account.accountCode?.toLowerCase().includes(searchText.toLowerCase())
        ) : true;
        const matchesType = accountTypeFilter ? account.accountType === accountTypeFilter : true;
        return matchesSearch && matchesType;
    });

    // FIXED: Columns definition - removed duplicate
    const columns = [
        {
            title: 'Account Code',
            dataIndex: 'accountCode',
            key: 'accountCode',
            sorter: (a, b) => a.accountCode.localeCompare(b.accountCode),
            render: (text) => (
                <span style={{
                    fontFamily: 'monospace',
                    fontWeight: '600',
                    color: colors.textPrimary
                }}>
                    {text}
                </span>
            )
        },
        {
            title: 'Account Name', // Fixed: Changed from duplicate "Account Type"
            dataIndex: 'accountName',
            key: 'accountName',
            sorter: (a, b) => a.accountName.localeCompare(b.accountName),
            render: (text) => (
                <span style={{ color: colors.textPrimary }}>{text}</span>
            )
        },
        {
            title: 'Account Type',
            dataIndex: 'accountType',
            key: 'accountType',
            render: (type) => getAccountTypeTag(type),
            filters: Object.keys(AccountType).map(key => ({
                text: AccountType[key].label,
                value: key
            })),
            onFilter: (value, record) => record.accountType === value
        },
        {
            title: 'Balance',
            dataIndex: 'balance',
            key: 'balance',
            sorter: (a, b) => (a.balance || 0) - (b.balance || 0),
            render: (balance) => {
                const isNegative = balance < 0;
                return (
                    <span style={{
                        color: isNegative ? colors.error : colors.success,
                        fontWeight: '600',
                        fontFamily: 'monospace'
                    }}>
                        {formatCurrency(balance)}
                    </span>
                );
            }
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Space size="middle">
                        <Tooltip title="Edit Account">
                            <Button
                                type="text"
                                icon={<EditOutlined />}
                                onClick={() => handleEdit(record)}
                                style={{ color: colors.info }}
                            />
                        </Tooltip>
                        <Popconfirm
                            title="Are you sure you want to delete this account?"
                            onConfirm={() => handleDelete(record.accountId)}
                            okText="Yes"
                            cancelText="No"
                            okButtonProps={{
                                style: {
                                    backgroundColor: colors.error,
                                    borderColor: colors.error
                                }
                            }}
                        >
                            <Tooltip title="Delete Account">
                                <Button
                                    type="text"
                                    icon={<DeleteOutlined />}
                                    style={{ color: colors.error }}
                                />
                            </Tooltip>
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
                    className="chart-of-accounts"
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
                                    <CalculatorOutlined style={{ fontSize: 24, color: colors.primary }} />
                                    <span style={{
                                        fontSize: 20,
                                        fontWeight: '600',
                                        color: colors.textPrimary
                                    }}>
                                        Chart of Accounts
                                    </span>
                                    <Tag color={isDarkMode ? 'default' : 'blue'}
                                         style={{
                                             backgroundColor: colors.primaryLight,
                                             color: colors.textPrimary,
                                             border: 'none'
                                         }}>
                                        {filteredAccounts.length} Accounts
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
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    >
                                        {isDarkMode ? 'Light' : 'Dark'}
                                    </Button>
                                    <Input
                                        placeholder="🔍 Search accounts..."
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        style={{
                                            width: 200,
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                        prefix={<BankOutlined style={{ color: colors.textSecondary }} />}
                                        allowClear
                                    />
                                    <Select
                                        placeholder="Filter by type"
                                        value={accountTypeFilter}
                                        onChange={setAccountTypeFilter}
                                        style={{
                                            width: 150,
                                            backgroundColor: colors.surface
                                        }}
                                        dropdownStyle={{
                                            backgroundColor: colors.surface
                                        }}
                                        allowClear
                                        suffixIcon={<FundOutlined style={{ color: colors.primary }} />}
                                    >
                                        {Object.keys(AccountType).map(key => (
                                            <Option key={key} value={key}>
                                                <Space>
                                                    <span>{AccountType[key].icon}</span>
                                                    {AccountType[key].label}
                                                </Space>
                                            </Option>
                                        ))}
                                    </Select>
                                    <Button
                                        icon={<ImportOutlined />}
                                        onClick={() => message.info('Import feature coming soon')}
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
                                            style={{
                                                backgroundColor: colors.primary,
                                                borderColor: colors.primary
                                            }}
                                        >
                                            Add Account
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
                            dataSource={filteredAccounts}
                            rowKey="accountId"
                            loading={loading}
                            pagination={{
                                pageSize: 10,
                                showSizeChanger: true,
                                showTotal: (total) => (
                                    <span style={{ color: colors.textSecondary }}>
                                        📊 {total} account{total !== 1 ? 's' : ''} total
                                    </span>
                                ),
                                style: {
                                    backgroundColor: colors.surface
                                }
                            }}
                            components={{
                                body: {
                                    row: ({ children, ...props }) => (
                                        <motion.tr
                                            {...props}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3 }}
                                            whileHover={{
                                                backgroundColor: colors.hoverBg,
                                                transition: { duration: 0.2 }
                                            }}
                                            style={{
                                                cursor: 'pointer',
                                                backgroundColor: colors.surface
                                            }}
                                        >
                                            {children}
                                        </motion.tr>
                                    )
                                }
                            }}
                        />
                    </Card>

                    {/* Add/Edit Modal */}
                    <Modal
                        title={
                            <motion.div
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                                style={{ color: colors.textPrimary }}
                            >
                                <Space>
                                    {editingAccount ? '✏️ Edit Account' : '➕ Add New Account'}
                                    <span style={{ fontSize: 14, color: colors.textSecondary }}>
                                        {editingAccount ? 'Update account details' : 'Create a new account'}
                                    </span>
                                </Space>
                            </motion.div>
                        }
                        open={modalVisible}
                        onCancel={() => setModalVisible(false)}
                        footer={null}
                        width={500}
                    >
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleSubmit}
                        >
                            <Form.Item
                                name="accountCode"
                                label={
                                    <span style={{ color: colors.textPrimary }}>
                                        <BankOutlined style={{ color: colors.primary, marginRight: 8 }} />
                                        Account Code
                                    </span>
                                }
                                rules={[
                                    { required: true, message: 'Please enter account code' },
                                    { pattern: /^\d+$/, message: 'Account code must be numeric' }
                                ]}
                            >
                                <Input
                                    placeholder="Enter account code"
                                    style={{
                                        backgroundColor: colors.surface,
                                        borderColor: colors.border,
                                        color: colors.textPrimary
                                    }}
                                />
                            </Form.Item>

                            <Form.Item
                                name="accountName"
                                label={
                                    <span style={{ color: colors.textPrimary }}>
                                        <DollarOutlined style={{ color: colors.primary, marginRight: 8 }} />
                                        Account Name
                                    </span>
                                }
                                rules={[
                                    { required: true, message: 'Please enter account name' },
                                    { min: 3, message: 'Account name must be at least 3 characters' }
                                ]}
                            >
                                <Input
                                    placeholder="Enter account name"
                                    style={{
                                        backgroundColor: colors.surface,
                                        borderColor: colors.border,
                                        color: colors.textPrimary
                                    }}
                                />
                            </Form.Item>

                            <Form.Item
                                name="accountType"
                                label={
                                    <span style={{ color: colors.textPrimary }}>
                                        <FundOutlined style={{ color: colors.primary, marginRight: 8 }} />
                                        Account Type
                                    </span>
                                }
                                rules={[{ required: true, message: 'Please select account type' }]}
                            >
                                <Select
                                    placeholder="Select account type"
                                    style={{
                                        backgroundColor: colors.surface
                                    }}
                                    dropdownStyle={{
                                        backgroundColor: colors.surface
                                    }}
                                >
                                    {Object.keys(AccountType).map(key => (
                                        <Option key={key} value={key}>
                                            <Space>
                                                <span>{AccountType[key].icon}</span>
                                                {AccountType[key].label}
                                            </Space>
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="balance"
                                label={
                                    <span style={{ color: colors.textPrimary }}>
                                        <CalculatorOutlined style={{ color: colors.primary, marginRight: 8 }} />
                                        Initial Balance
                                    </span>
                                }
                                rules={[
                                    { pattern: /^\d*\.?\d*$/, message: 'Please enter a valid number' }
                                ]}
                            >
                                <Input
                                    placeholder="Enter initial balance (optional)"
                                    prefix="$"
                                    style={{
                                        backgroundColor: colors.surface,
                                        borderColor: colors.border,
                                        color: colors.textPrimary
                                    }}
                                />
                            </Form.Item>

                            <Form.Item className="modal-footer">
                                <Space style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button
                                        onClick={() => setModalVisible(false)}
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        style={{
                                            backgroundColor: colors.primary,
                                            borderColor: colors.primary
                                        }}
                                    >
                                        {editingAccount ? 'Update' : 'Add'} Account ✨
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </Modal>
                </motion.div>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default ChartOfAccounts;