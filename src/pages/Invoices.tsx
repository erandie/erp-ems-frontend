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
    theme,
    InputNumber,
    Divider,
    Statistic,
    Row,
    Col
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    ExportOutlined,
    ImportOutlined,
    MoonOutlined,
    SunOutlined,
    FileTextOutlined,
    PrinterOutlined,
    ShoppingOutlined,
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import toast from "react-hot-toast";
import type { Invoice as InvoiceType, InvoiceItem } from "../types/Invoice.ts";

const { Option } = Select;

// Theme configuration
const lightTheme = {
    primary: '#10b981',
    primaryLight: '#a7f3d0',
    primaryDark: '#047857',
    background: '#f8fafc',
    surface: '#ffffff',
    textPrimary: '#1e293b',
    textSecondary: '#64748b',
    border: '#e2e8f0',
    shadow: 'rgba(16, 185, 129, 0.1)',
    cardBg: '#ffffff',
    hoverBg: '#f1f5f9',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6'
};

const darkTheme = {
    primary: '#34d399',
    primaryLight: '#10b981',
    primaryDark: '#6ee7b7',
    background: '#0f172a',
    surface: '#1e293b',
    textPrimary: '#f1f5f9',
    textSecondary: '#94a3b8',
    border: '#334155',
    shadow: 'rgba(52, 211, 153, 0.2)',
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

const Invoices: React.FC = () => {
    const [invoices, setInvoices] = useState<InvoiceType[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [viewModalVisible, setViewModalVisible] = useState<boolean>(false);
    const [editingInvoice, setEditingInvoice] = useState<InvoiceType | null>(null);
    const [viewingInvoice, setViewingInvoice] = useState<InvoiceType | null>(null);
    const [searchText, setSearchText] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<string>("");
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
    const [form] = Form.useForm();
    const [items, setItems] = useState<InvoiceItem[]>([{ itemName: '', quantity: 1, price: 0 }]);

    const colors = isDarkMode ? darkTheme : lightTheme;

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        document.body.style.backgroundColor = !isDarkMode ? darkTheme.background : lightTheme.background;
    };

    const fetchInvoices = async () => {
        try {
            setLoading(true);
            const result = await fetch("http://localhost:8080/api/v1/invoice/get");
            if (!result.ok) throw new Error("Failed to get invoices! :(");
            const rawData = await result.json();
            const formattedData = rawData.map((invoice: any) => ({
                ...invoice,
                id: invoice.invoiceNumber,
                invoiceNumber: invoice.invoiceNumber,
                discount: invoice.discount || 0,
                taxRate: invoice.taxRate || 0,
                items: invoice.items || [],
                totalAmount: invoice.totalAmount || 0,
                createdAt: invoice.createdAt || new Date().toISOString(),
                status: invoice.status || 'pending',
                customerName: invoice.customerName,
                customerEmail: invoice.customerEmail
            }));
            setInvoices(formattedData);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    useEffect(() => {
        document.body.style.backgroundColor = colors.background;
    }, [colors.background]);

    const handleAdd = () => {
        setEditingInvoice(null);
        form.resetFields();
        setItems([{ itemName: '', quantity: 1, price: 0 }]);
        setModalVisible(true);
    };

    const handleEdit = (invoice: InvoiceType) => {
        setEditingInvoice(invoice);
        form.setFieldsValue({
            invoiceNumber: invoice.invoiceNumber,
            discount: invoice.discount,
            taxRate: invoice.taxRate,
            customerName: invoice.customerName,
            customerEmail: invoice.customerEmail,
            status: invoice.status
        });
        setItems(invoice.items && invoice.items.length > 0 ? invoice.items : [{ itemName: '', quantity: 1, price: 0 }]);
        setModalVisible(true);
    };

    const handleView = (invoice: InvoiceType) => {
        setViewingInvoice(invoice);
        setViewModalVisible(true);
    };

    const handleDelete = async (invoiceNumber: string) => {
        try {
            // Add actual API call here
            // await fetch(`http://localhost:8080/api/v1/invoice/${invoiceNumber}`, { method: "DELETE" });

            setInvoices(invoices.filter(inv => inv.invoiceNumber !== invoiceNumber));
            toast.success('Invoice deleted successfully');
        } catch (error) {
            toast.error('Failed to delete invoice');
        }
    };

    const calculateItemTotal = (item: InvoiceItem) => {
        return (item.quantity || 0) * (item.price || 0);
    };

    const calculateSubtotal = () => {
        return items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
    };

    const calculateTax = (subtotal: number, taxRate: number) => {
        return (subtotal * (taxRate || 0)) / 100;
    };

    const calculateTotal = () => {
        const subtotal = calculateSubtotal();
        const discount = form.getFieldValue('discount') || 0;
        const taxRate = form.getFieldValue('taxRate') || 0;
        const tax = calculateTax(subtotal, taxRate);
        return subtotal - discount + tax;
    };

    const handleSubmit = async (values: any) => {
        try {
            // Validate items
            const validItems = items.filter(item => item.itemName && item.quantity > 0 && item.price > 0);
            if (validItems.length === 0) {
                toast.error('Please add at least one valid item');
                return;
            }

            const subtotal = calculateSubtotal();
            const total = calculateTotal();

            const payload = {
                invoiceNumber: values.invoiceNumber,
                discount: values.discount || 0,
                taxRate: values.taxRate || 0,
                items: validItems,
                totalAmount: total,
                customerName: values.customerName,
                customerEmail: values.customerEmail,
                status: values.status || 'pending',
                createdAt: new Date().toISOString()
            };

            const loadingToast = toast.loading(editingInvoice ? 'Updating...' : 'Creating...');

            if (editingInvoice) {
                const res = await fetch(`http://localhost:8080/api/v1/invoice/${editingInvoice.invoiceNumber}`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });

                toast.dismiss(loadingToast);

                if (!res.ok) throw new Error("Failed to update invoice!");

                await Swal.fire({
                    icon: "success",
                    title: "Invoice updated!",
                    text: `Invoice ${values.invoiceNumber} was updated successfully.`,
                    background: colors.surface,
                    color: colors.textPrimary,
                    iconColor: colors.primary,
                    confirmButtonColor: colors.primary,
                });
            } else {
                const res = await fetch("http://localhost:8080/api/v1/invoice/save", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });

                toast.dismiss(loadingToast);

                if (!res.ok) throw new Error("Failed to create invoice!");

                await Swal.fire({
                    icon: "success",
                    title: "Invoice created!",
                    text: `Invoice ${values.invoiceNumber} was created successfully.`,
                    background: colors.surface,
                    color: colors.textPrimary,
                    iconColor: colors.primary,
                    confirmButtonColor: colors.primary,
                });
            }

            setModalVisible(false);
            await fetchInvoices();
            form.resetFields();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Something went wrong!");
        }
    };

    const addItem = () => {
        setItems([...items, { itemName: '', quantity: 1, price: 0 }]);
    };

    const removeItem = (index: number) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        setItems(newItems);
    };

    const updateItem = (index: number, field: keyof InvoiceItem, value: any) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const getStatusTag = (status: string = 'pending') => {
        const statusConfig: Record<string, { color: string; text: string; icon: string }> = {
            paid: { color: colors.success, text: 'Paid', icon: '✅' },
            pending: { color: colors.warning, text: 'Pending', icon: '⏳' },
            overdue: { color: colors.error, text: 'Overdue', icon: '⚠️' }
        };
        const config = statusConfig[status] || statusConfig.pending;
        return (
            <Tag color={config.color} style={{ borderRadius: '12px', padding: '4px 12px' }}>
                {config.icon} {config.text}
            </Tag>
        );
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2
        }).format(amount || 0);
    };

    const filteredInvoices = invoices.filter(inv => {
        const matchesSearch = searchText ? (
            inv.invoiceNumber?.toLowerCase().includes(searchText.toLowerCase()) ||
            inv.customerName?.toLowerCase().includes(searchText.toLowerCase())
        ) : true;
        const matchesStatus = statusFilter ? inv.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        {
            title: 'Invoice #',
            dataIndex: 'invoiceNumber',
            key: 'invoiceNumber',
            sorter: (a: InvoiceType, b: InvoiceType) => a.invoiceNumber.localeCompare(b.invoiceNumber),
            render: (text: string) => (
                <span style={{ fontFamily: 'monospace', fontWeight: '600', color: colors.primary }}>
                    {text}
                </span>
            )
        },
        {
            title: 'Customer',
            key: 'customer',
            render: (_: any, record: InvoiceType) => (
                <div>
                    <div style={{ fontWeight: 500, color: colors.textPrimary }}>
                        {record.customerName || 'Walk-in Customer'}
                    </div>
                    {record.customerEmail && (
                        <div style={{ fontSize: 12, color: colors.textSecondary }}>{record.customerEmail}</div>
                    )}
                </div>
            )
        },
        {
            title: 'Items',
            key: 'items',
            render: (_: any, record: InvoiceType) => (
                <Tooltip title={record.items?.map(i => `${i.quantity}x ${i.itemName}`).join('\n')}>
                    <span style={{ color: colors.textSecondary }}>
                        {record.items?.length || 0} item{record.items?.length !== 1 ? 's' : ''}
                    </span>
                </Tooltip>
            )
        },
        {
            title: 'Total',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            sorter: (a: InvoiceType, b: InvoiceType) => a.totalAmount - b.totalAmount,
            render: (amount: number) => (
                <span style={{ fontWeight: '600', color: colors.success }}>
                    {formatCurrency(amount)}
                </span>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => getStatusTag(status),
            filters: [
                { text: 'Paid', value: 'paid' },
                { text: 'Pending', value: 'pending' },
                { text: 'Overdue', value: 'overdue' }
            ],
            onFilter: (value: any, record: InvoiceType) => record.status === value
        },
        {
            title: 'Date',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date: string) => (
                <span style={{ color: colors.textSecondary }}>
                    {date ? new Date(date).toLocaleDateString() : 'N/A'}
                </span>
            ),
            sorter: (a: InvoiceType, b: InvoiceType) =>
                new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: InvoiceType) => (
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Space size="middle">
                        <Tooltip title="View Invoice">
                            <Button
                                type="text"
                                icon={<FileTextOutlined />}
                                onClick={() => handleView(record)}
                                style={{ color: colors.info }}
                            />
                        </Tooltip>
                        <Tooltip title="Edit">
                            <Button
                                type="text"
                                icon={<EditOutlined />}
                                onClick={() => handleEdit(record)}
                                style={{ color: colors.primary }}
                            />
                        </Tooltip>
                        <Tooltip title="Print">
                            <Button
                                type="text"
                                icon={<PrinterOutlined />}
                                onClick={() => window.print()}
                                style={{ color: colors.textSecondary }}
                            />
                        </Tooltip>
                        <Popconfirm
                            title="Delete this invoice?"
                            description="This action cannot be undone"
                            onConfirm={() => handleDelete(record.invoiceNumber)}
                            okText="Yes"
                            cancelText="No"
                            okButtonProps={{
                                style: {
                                    backgroundColor: colors.error,
                                    borderColor: colors.error
                                }
                            }}
                        >
                            <Tooltip title="Delete">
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
                    className="invoices-container"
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
                                    <FileTextOutlined style={{ fontSize: 24, color: colors.primary }} />
                                    <span style={{ fontSize: 20, fontWeight: '600', color: colors.textPrimary }}>
                                        Invoices
                                    </span>
                                    <Tag color={isDarkMode ? 'default' : 'green'}>
                                        {filteredInvoices.length} Invoice{filteredInvoices.length !== 1 ? 's' : ''}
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
                                        placeholder="🔍 Search invoices..."
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        allowClear
                                        prefix={<FileTextOutlined style={{ color: colors.primary }} />}
                                        style={{
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.textPrimary,
                                            width: 200
                                        }}
                                    />
                                    <Select
                                        placeholder="Filter by status"
                                        value={statusFilter}
                                        onChange={setStatusFilter}
                                        allowClear
                                        style={{
                                            backgroundColor: colors.surface,
                                            minWidth: 130
                                        }}
                                        popupStyle={{
                                            backgroundColor: colors.surface
                                        }}
                                    >
                                        <Option value="paid">✅ Paid</Option>
                                        <Option value="pending">⏳ Pending</Option>
                                        <Option value="overdue">⚠️ Overdue</Option>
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
                                            New Invoice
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
                            dataSource={filteredInvoices}
                            rowKey="invoiceNumber"
                            loading={loading}
                            pagination={{
                                pageSize: 10,
                                showSizeChanger: true,
                                showTotal: (total) => (
                                    <span style={{ color: colors.textSecondary }}>
                                        📄 {total} invoice{total !== 1 ? 's' : ''} total
                                    </span>
                                ),
                            }}
                        />
                    </Card>

                    {/* Add/Edit Invoice Modal */}
                    <Modal
                        title={
                            <motion.div
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                            >
                                <Space>
                                    {editingInvoice ? '✏️ Edit Invoice' : '➕ Create New Invoice'}
                                    <span style={{ fontSize: 14, color: colors.textSecondary }}>
                                        {editingInvoice ? 'Update invoice details' : 'Fill in the invoice information'}
                                    </span>
                                </Space>
                            </motion.div>
                        }
                        open={modalVisible}
                        onCancel={() => setModalVisible(false)}
                        footer={null}
                        width={800}
                        className="soft-modal"
                    >
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleSubmit}
                        >
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        name="invoiceNumber"
                                        label={<span><FileTextOutlined style={{ color: colors.primary }} /> Invoice Number</span>}
                                        rules={[{ required: true, message: 'Please enter invoice number' }]}
                                    >
                                        <Input
                                            placeholder="e.g., INV-001"
                                            variant="outlined"
                                            style={{
                                                backgroundColor: colors.surface,
                                                borderColor: colors.border,
                                                color: colors.textPrimary
                                            }}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="status"
                                        label="Status"
                                        initialValue="pending"
                                    >
                                        <Select
                                            variant="outlined"
                                            style={{
                                                backgroundColor: colors.surface,
                                            }}
                                        >
                                            <Option value="paid">✅ Paid</Option>
                                            <Option value="pending">⏳ Pending</Option>
                                            <Option value="overdue">⚠️ Overdue</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        name="customerName"
                                        label="Customer Name"
                                    >
                                        <Input
                                            placeholder="Enter customer name"
                                            variant="outlined"
                                            style={{
                                                backgroundColor: colors.surface,
                                                borderColor: colors.border,
                                                color: colors.textPrimary
                                            }}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="customerEmail"
                                        label="Customer Email"
                                    >
                                        <Input
                                            placeholder="customer@example.com"
                                            variant="outlined"
                                            style={{
                                                backgroundColor: colors.surface,
                                                borderColor: colors.border,
                                                color: colors.textPrimary
                                            }}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Divider orientation="left" style={{ color: colors.textSecondary }}>
                                <ShoppingOutlined style={{ color: colors.primary }} /> Invoice Items
                            </Divider>

                            <AnimatePresence>
                                {items.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Row gutter={8} align="middle" style={{ marginBottom: 8 }}>
                                            <Col span={8}>
                                                <Input
                                                    placeholder="Item name"
                                                    value={item.itemName}
                                                    onChange={(e) => updateItem(index, 'itemName', e.target.value)}
                                                    variant="outlined"
                                                    style={{
                                                        backgroundColor: colors.surface,
                                                        borderColor: colors.border,
                                                        color: colors.textPrimary
                                                    }}
                                                />
                                            </Col>
                                            <Col span={4}>
                                                <InputNumber
                                                    placeholder="Qty"
                                                    min={1}
                                                    value={item.quantity}
                                                    onChange={(value) => updateItem(index, 'quantity', value)}
                                                    variant="outlined"
                                                    style={{
                                                        width: '100%',
                                                        backgroundColor: colors.surface,
                                                        borderColor: colors.border,
                                                        color: colors.textPrimary
                                                    }}
                                                />
                                            </Col>
                                            <Col span={5}>
                                                <InputNumber
                                                    placeholder="Price"
                                                    min={0}
                                                    value={item.price}
                                                    onChange={(value) => updateItem(index, 'price', value)}
                                                    formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                                    parser={value => value!.replace(/\$\s?|(,*)/g, '')}
                                                    variant="outlined"
                                                    style={{
                                                        width: '100%',
                                                        backgroundColor: colors.surface,
                                                        borderColor: colors.border,
                                                        color: colors.textPrimary
                                                    }}
                                                />
                                            </Col>
                                            <Col span={5}>
                                                <span style={{ color: colors.textPrimary, fontWeight: 500 }}>
                                                    Total: {formatCurrency(calculateItemTotal(item))}
                                                </span>
                                            </Col>
                                            <Col span={2}>
                                                {items.length > 1 && (
                                                    <Button
                                                        type="text"
                                                        danger
                                                        icon={<DeleteOutlined />}
                                                        onClick={() => removeItem(index)}
                                                    />
                                                )}
                                            </Col>
                                        </Row>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            <Button
                                type="dashed"
                                onClick={addItem}
                                icon={<PlusOutlined />}
                                style={{
                                    width: '100%',
                                    marginTop: 8,
                                    marginBottom: 16,
                                    backgroundColor: colors.surface,
                                    borderColor: colors.primary,
                                    color: colors.primary
                                }}
                            >
                                Add Item
                            </Button>

                            <Row gutter={16} justify="end">
                                <Col span={8}>
                                    <Card size="small" style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
                                        <Statistic
                                            title="Subtotal"
                                            value={calculateSubtotal()}
                                            precision={2}
                                            prefix="$"
                                            valueStyle={{ color: colors.textPrimary }}
                                        />
                                        <Divider style={{ margin: '12px 0' }} />
                                        <Form.Item name="discount" label="Discount" style={{ marginBottom: 8 }}>
                                            <InputNumber
                                                min={0}
                                                placeholder="Amount"
                                                variant="outlined"
                                                style={{
                                                    width: '100%',
                                                    backgroundColor: colors.surface,
                                                    borderColor: colors.border,
                                                    color: colors.textPrimary
                                                }}
                                                formatter={value => `$ ${value}`}
                                                parser={value => value!.replace(/\$\s?|(,*)/g, '')}
                                            />
                                        </Form.Item>
                                        <Form.Item name="taxRate" label="Tax Rate %" style={{ marginBottom: 8 }}>
                                            <InputNumber
                                                min={0}
                                                max={100}
                                                placeholder="Rate"
                                                variant="outlined"
                                                style={{
                                                    width: '100%',
                                                    backgroundColor: colors.surface,
                                                    borderColor: colors.border,
                                                    color: colors.textPrimary
                                                }}
                                                formatter={value => `${value}%`}
                                                parser={value => value!.replace('%', '')}
                                            />
                                        </Form.Item>
                                        <Divider style={{ margin: '12px 0' }} />
                                        <Statistic
                                            title="Total"
                                            value={calculateTotal()}
                                            precision={2}
                                            prefix="$"
                                            valueStyle={{ color: colors.primary, fontWeight: 'bold' }}
                                        />
                                    </Card>
                                </Col>
                            </Row>

                            <Form.Item className="modal-footer" style={{ marginTop: 16 }}>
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
                                        {editingInvoice ? 'Update' : 'Create'} Invoice ✨
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </Modal>

                    {/* View Invoice Modal */}
                    <Modal
                        title={
                            <Space>
                                <FileTextOutlined style={{ color: colors.primary }} />
                                <span style={{ color: colors.textPrimary }}>Invoice Details</span>
                            </Space>
                        }
                        open={viewModalVisible}
                        onCancel={() => setViewModalVisible(false)}
                        footer={[
                            <Button
                                key="close"
                                onClick={() => setViewModalVisible(false)}
                                style={{
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                    color: colors.textPrimary
                                }}
                            >
                                Close
                            </Button>,
                            <Button
                                key="print"
                                icon={<PrinterOutlined />}
                                onClick={() => window.print()}
                                style={{
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                    color: colors.textPrimary
                                }}
                            >
                                Print
                            </Button>,
                            <Button
                                key="edit"
                                type="primary"
                                onClick={() => {
                                    setViewModalVisible(false);
                                    handleEdit(viewingInvoice!);
                                }}
                                style={{
                                    backgroundColor: colors.primary,
                                    borderColor: colors.primary
                                }}
                            >
                                Edit Invoice
                            </Button>
                        ]}
                        width={700}
                        className="soft-modal"
                    >
                        <AnimatePresence mode="wait">
                            {viewingInvoice && (
                                <motion.div
                                    key={viewingInvoice.invoiceNumber}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div style={{ padding: '20px' }}>
                                        {/* Invoice Header */}
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginBottom: '24px',
                                            padding: '16px',
                                            backgroundColor: colors.surface,
                                            borderRadius: '8px'
                                        }}>
                                            <div>
                                                <h2 style={{ color: colors.primary, marginBottom: '4px' }}>
                                                    {viewingInvoice.invoiceNumber}
                                                </h2>
                                                <p style={{ color: colors.textSecondary }}>
                                                    Date: {viewingInvoice.createdAt ? new Date(viewingInvoice.createdAt).toLocaleDateString() : 'N/A'}
                                                </p>
                                            </div>
                                            <div>
                                                {getStatusTag(viewingInvoice.status)}
                                            </div>
                                        </div>

                                        {/* Customer Info */}
                                        {(viewingInvoice.customerName || viewingInvoice.customerEmail) && (
                                            <div style={{
                                                marginBottom: '24px',
                                                padding: '16px',
                                                backgroundColor: colors.surface,
                                                borderRadius: '8px'
                                            }}>
                                                <h3 style={{ color: colors.textPrimary, marginBottom: '8px' }}>
                                                    Customer Information
                                                </h3>
                                                {viewingInvoice.customerName && (
                                                    <p style={{ color: colors.textPrimary }}>Name: {viewingInvoice.customerName}</p>
                                                )}
                                                {viewingInvoice.customerEmail && (
                                                    <p style={{ color: colors.textSecondary }}>Email: {viewingInvoice.customerEmail}</p>
                                                )}
                                            </div>
                                        )}

                                        {/* Items Table */}
                                        <div style={{
                                            marginBottom: '24px',
                                            padding: '16px',
                                            backgroundColor: colors.surface,
                                            borderRadius: '8px'
                                        }}>
                                            <h3 style={{ color: colors.textPrimary, marginBottom: '16px' }}>
                                                Items
                                            </h3>
                                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                <thead>
                                                <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                                                    <th style={{ textAlign: 'left', padding: '8px', color: colors.textSecondary }}>Item</th>
                                                    <th style={{ textAlign: 'right', padding: '8px', color: colors.textSecondary }}>Qty</th>
                                                    <th style={{ textAlign: 'right', padding: '8px', color: colors.textSecondary }}>Price</th>
                                                    <th style={{ textAlign: 'right', padding: '8px', color: colors.textSecondary }}>Total</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {viewingInvoice.items && viewingInvoice.items.length > 0 ? (
                                                    viewingInvoice.items.map((item, index) => (
                                                        <tr key={index} style={{ borderBottom: `1px solid ${colors.border}` }}>
                                                            <td style={{ padding: '8px', color: colors.textPrimary }}>{item.itemName}</td>
                                                            <td style={{ textAlign: 'right', padding: '8px', color: colors.textPrimary }}>{item.quantity}</td>
                                                            <td style={{ textAlign: 'right', padding: '8px', color: colors.textPrimary }}>
                                                                {formatCurrency(item.price)}
                                                            </td>
                                                            <td style={{ textAlign: 'right', padding: '8px', color: colors.textPrimary }}>
                                                                {formatCurrency(item.quantity * item.price)}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={4} style={{ textAlign: 'center', padding: '20px', color: colors.textSecondary }}>
                                                            No items found
                                                        </td>
                                                    </tr>
                                                )}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Totals */}
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'flex-end',
                                            padding: '16px',
                                            backgroundColor: colors.surface,
                                            borderRadius: '8px'
                                        }}>
                                            <div style={{ width: '300px' }}>
                                                <div style={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    marginBottom: '8px',
                                                    color: colors.textSecondary
                                                }}>
                                                    <span>Subtotal:</span>
                                                    <span>{formatCurrency(viewingInvoice.items?.reduce((sum, item) =>
                                                        sum + (item.quantity * item.price), 0) || 0)}</span>
                                                </div>
                                                {viewingInvoice.discount > 0 && (
                                                    <div style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        marginBottom: '8px',
                                                        color: colors.textSecondary
                                                    }}>
                                                        <span>Discount:</span>
                                                        <span>-{formatCurrency(viewingInvoice.discount)}</span>
                                                    </div>
                                                )}
                                                {viewingInvoice.taxRate > 0 && (
                                                    <div style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        marginBottom: '8px',
                                                        color: colors.textSecondary
                                                    }}>
                                                        <span>Tax ({viewingInvoice.taxRate}%):</span>
                                                        <span>{formatCurrency(((viewingInvoice.items?.reduce((sum, item) =>
                                                            sum + (item.quantity * item.price), 0) || 0) - (viewingInvoice.discount || 0)) * (viewingInvoice.taxRate || 0) / 100)}</span>
                                                    </div>
                                                )}
                                                <Divider style={{ margin: '12px 0' }} />
                                                <div style={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    fontSize: '18px',
                                                    fontWeight: 'bold',
                                                    color: colors.primary
                                                }}>
                                                    <span>Total:</span>
                                                    <span>{formatCurrency(viewingInvoice.totalAmount)}</span>
                                                </div>
                                            </div>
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

export default Invoices;