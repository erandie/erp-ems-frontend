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
    DatePicker,
    Descriptions,
    Badge
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    ExportOutlined,
    ImportOutlined,
    EyeOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    FileTextOutlined,
    CalendarOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import '../css/JournalEntries.css';

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

// Status enum mapping
const EntryStatus = {
    DRAFT: 'Draft',
    POSTED: 'Posted',
    VOID: 'Void',
    PENDING: 'Pending Approval'
};

const JournalEntries = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [viewModalVisible, setViewModalVisible] = useState(false);
    const [editingEntry, setEditingEntry] = useState(null);
    const [viewingEntry, setViewingEntry] = useState(null);
    const [form] = Form.useForm();
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    // Mock data - replace with actual API calls
    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        setLoading(true);
        try {
            // Mock data for demonstration
            setTimeout(() => {
                const mockData = [
                    {
                        journalId: 1,
                        journalNumber: 'JE-2024-001',
                        date: '2024-01-15',
                        description: 'Monthly rent payment',
                        status: 'POSTED',
                        totalDebit: 5000.00,
                        totalCredit: 5000.00,
                        lines: [
                            { accountId: 1, accountName: 'Rent Expense', debit: 5000, credit: 0 },
                            { accountId: 2, accountName: 'Cash', debit: 0, credit: 5000 }
                        ]
                    },
                    {
                        journalId: 2,
                        journalNumber: 'JE-2024-002',
                        date: '2024-01-20',
                        description: 'Office supplies purchase',
                        status: 'DRAFT',
                        totalDebit: 350.50,
                        totalCredit: 350.50,
                        lines: [
                            { accountId: 3, accountName: 'Office Supplies', debit: 350.50, credit: 0 },
                            { accountId: 2, accountName: 'Cash', debit: 0, credit: 350.50 }
                        ]
                    },
                    {
                        journalId: 3,
                        journalNumber: 'JE-2024-003',
                        date: '2024-01-22',
                        description: 'Service revenue',
                        status: 'PENDING',
                        totalDebit: 1200.00,
                        totalCredit: 1200.00,
                        lines: [
                            { accountId: 2, accountName: 'Cash', debit: 1200, credit: 0 },
                            { accountId: 4, accountName: 'Service Revenue', debit: 0, credit: 1200 }
                        ]
                    },
                    {
                        journalId: 4,
                        journalNumber: 'JE-2024-004',
                        date: '2024-01-25',
                        description: 'Voided transaction',
                        status: 'VOID',
                        totalDebit: 0,
                        totalCredit: 0,
                        lines: []
                    }
                ];
                setEntries(mockData);
                setLoading(false);
            }, 1000);
        } catch (error) {
            message.error('Failed to fetch journal entries');
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingEntry(null);
        form.resetFields();
        form.setFieldsValue({
            date: dayjs(),
            status: 'DRAFT'
        });
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingEntry(record);
        form.setFieldsValue({
            journalNumber: record.journalNumber,
            date: dayjs(record.date),
            description: record.description,
            status: record.status
        });
        setModalVisible(true);
    };

    const handleView = (record) => {
        setViewingEntry(record);
        setViewModalVisible(true);
    };

    const handleDelete = async (journalId) => {
        try {
            setEntries(entries.filter(entry => entry.journalId !== journalId));
            message.success('Journal entry deleted successfully');
        } catch (error) {
            message.error('Failed to delete journal entry');
        }
    };

    const handleSubmit = async (values) => {
        try {
            const formattedValues = {
                ...values,
                date: values.date.format('YYYY-MM-DD')
            };

            if (editingEntry) {
                // Update existing entry
                const updatedEntries = entries.map(entry =>
                    entry.journalId === editingEntry.journalId
                        ? { ...entry, ...formattedValues }
                        : entry
                );
                setEntries(updatedEntries);
                message.success('Journal entry updated successfully');
            } else {
                // Add new entry
                const newEntry = {
                    ...formattedValues,
                    journalId: entries.length + 1,
                    journalNumber: `JE-${dayjs().format('YYYY')}-${String(entries.length + 1).padStart(3, '0')}`,
                    totalDebit: 0,
                    totalCredit: 0,
                    lines: []
                };
                setEntries([...entries, newEntry]);
                message.success('Journal entry created successfully');
            }
            setModalVisible(false);
            form.resetFields();
        } catch (error) {
            message.error('Failed to save journal entry');
        }
    };

    const handleStatusChange = async (journalId, newStatus) => {
        try {
            const updatedEntries = entries.map(entry =>
                entry.journalId === journalId
                    ? { ...entry, status: newStatus }
                    : entry
            );
            setEntries(updatedEntries);
            message.success(`Status updated to ${EntryStatus[newStatus]}`);
        } catch (error) {
            message.error('Failed to update status');
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            DRAFT: 'default',
            POSTED: 'success',
            VOID: 'error',
            PENDING: 'processing'
        };
        return colors[status] || 'default';
    };

    const getStatusBadge = (status) => {
        const badges = {
            DRAFT: <Badge status="default" text="Draft" />,
            POSTED: <Badge status="success" text="Posted" />,
            VOID: <Badge status="error" text="Void" />,
            PENDING: <Badge status="processing" text="Pending" />
        };
        return badges[status] || <Badge status="default" text={status} />;
    };

    const filteredEntries = entries.filter(entry => {
        const matchesSearch =
            entry.journalNumber?.toLowerCase().includes(searchText.toLowerCase()) ||
            entry.description?.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = statusFilter ? entry.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        {
            title: 'Journal #',
            dataIndex: 'journalNumber',
            key: 'journalNumber',
            sorter: (a, b) => a.journalNumber.localeCompare(b.journalNumber),
            render: (text, record) => (
                <Button
                    type="link"
                    style={{ padding: 0, fontWeight: 500 }}
                    onClick={() => handleView(record)}
                >
                    {text}
                </Button>
            )
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            sorter: (a, b) => new Date(a.date) - new Date(b.date),
            render: (date) => (
                <Space>
                    <CalendarOutlined style={{ color: '#cc99aa' }} />
                    <span>{dayjs(date).format('MMM D, YYYY')}</span>
                </Space>
            )
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            ellipsis: true,
        },
        {
            title: 'Total',
            key: 'total',
            render: (_, record) => (
                <span style={{ fontWeight: 600, color: '#7c5a6b' }}>
                    ${(record.totalDebit || 0).toFixed(2)}
                </span>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => getStatusBadge(status),
            filters: Object.keys(EntryStatus).map(key => ({
                text: EntryStatus[key],
                value: key
            })),
            onFilter: (value, record) => record.status === value
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<EyeOutlined />}
                        onClick={() => handleView(record)}
                        className="action-btn view"
                        title="View"
                    />
                    {record.status !== 'POSTED' && record.status !== 'VOID' && (
                        <>
                            <Button
                                type="text"
                                icon={<EditOutlined />}
                                onClick={() => handleEdit(record)}
                                className="action-btn edit"
                                title="Edit"
                            />
                            <Popconfirm
                                title="Are you sure you want to delete this entry?"
                                onConfirm={() => handleDelete(record.journalId)}
                                okText="Yes"
                                cancelText="No"
                            >
                                <Button
                                    type="text"
                                    icon={<DeleteOutlined />}
                                    className="action-btn delete"
                                    title="Delete"
                                />
                            </Popconfirm>
                        </>
                    )}
                    {record.status === 'PENDING' && (
                        <Button
                            type="text"
                            icon={<CheckCircleOutlined />}
                            onClick={() => handleStatusChange(record.journalId, 'POSTED')}
                            className="action-btn approve"
                            title="Approve"
                        />
                    )}
                </Space>
            )
        }
    ];

    return (
        <div className="journal-entries">
            <Card
                title={
                    <Space>
                        <FileTextOutlined style={{ fontSize: 24, color: '#cc99aa' }} />
                        <span>Journal Entries</span>
                    </Space>
                }
                extra={
                    <Space wrap>
                        <Input
                            placeholder="🔍 Search entries..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{ width: 200, borderRadius: 40 }}
                            allowClear
                        />
                        <Select
                            placeholder="Filter by status"
                            value={statusFilter}
                            onChange={setStatusFilter}
                            style={{ width: 150, borderRadius: 40 }}
                            allowClear
                        >
                            {Object.keys(EntryStatus).map(key => (
                                <Option key={key} value={key}>{EntryStatus[key]}</Option>
                            ))}
                        </Select>
                        <Button
                            icon={<ImportOutlined />}
                            onClick={() => message.info('Import feature coming soon')}
                            className="soft-button"
                        >
                            Import
                        </Button>
                        <Button
                            icon={<ExportOutlined />}
                            onClick={() => message.info('Export feature coming soon')}
                            className="soft-button"
                        >
                            Export
                        </Button>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={handleAdd}
                            className="primary-soft-button"
                        >
                            New Entry
                        </Button>
                    </Space>
                }
            >
                <Table
                    columns={columns}
                    dataSource={filteredEntries}
                    rowKey="journalId"
                    loading={loading}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `✨ ${total} entries total`,
                        className: "soft-pagination"
                    }}
                />
            </Card>

            {/* Add/Edit Modal */}
            <Modal
                title={editingEntry ? '✏️ Edit Journal Entry' : '📝 Create Journal Entry'}
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                width={550}
                className="soft-modal"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                >
                    <Form.Item
                        name="journalNumber"
                        label="Journal Number"
                        hidden={!editingEntry}
                    >
                        <Input disabled />
                    </Form.Item>

                    <Form.Item
                        name="date"
                        label="📅 Entry Date"
                        rules={[{ required: true, message: 'Please select the date' }]}
                    >
                        <DatePicker
                            style={{ width: '100%', borderRadius: 40 }}
                            format="YYYY-MM-DD"
                            disabledDate={(current) => current && current > dayjs().endOf('day')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="📋 Description"
                        rules={[
                            { required: true, message: 'Please enter a description' },
                            { min: 5, message: 'Description must be at least 5 characters' }
                        ]}
                    >
                        <TextArea
                            rows={3}
                            placeholder="Enter journal entry description..."
                            style={{ borderRadius: 20 }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="📊 Status"
                        rules={[{ required: true, message: 'Please select status' }]}
                    >
                        <Select placeholder="Select status" style={{ borderRadius: 40 }}>
                            {Object.keys(EntryStatus).map(key => (
                                <Option key={key} value={key}>
                                    {EntryStatus[key]}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item className="modal-actions">
                        <Space style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Button onClick={() => setModalVisible(false)} className="soft-button">
                                Cancel
                            </Button>
                            <Button type="primary" htmlType="submit" className="primary-soft-button">
                                {editingEntry ? 'Update Entry' : 'Create Entry'} ✨
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>

            {/* View Modal */}
            <Modal
                title={`📄 Journal Entry ${viewingEntry?.journalNumber}`}
                open={viewModalVisible}
                onCancel={() => setViewModalVisible(false)}
                footer={[
                    <Button key="close" onClick={() => setViewModalVisible(false)} className="soft-button">
                        Close
                    </Button>
                ]}
                width={700}
                className="soft-modal"
            >
                {viewingEntry && (
                    <div className="view-entry">
                        <Descriptions bordered column={2} className="soft-descriptions">
                            <Descriptions.Item label="Journal Number" span={2}>
                                <strong>{viewingEntry.journalNumber}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Date">
                                {dayjs(viewingEntry.date).format('MMMM D, YYYY')}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                {getStatusBadge(viewingEntry.status)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Description" span={2}>
                                {viewingEntry.description}
                            </Descriptions.Item>
                        </Descriptions>

                        <div className="journal-lines">
                            <h3>Journal Lines</h3>
                            <Table
                                dataSource={viewingEntry.lines}
                                rowKey={(record, index) => index}
                                pagination={false}
                                size="small"
                                className="lines-table"
                                footer={() => (
                                    <div className="table-footer">
                                        <Space size="large">
                                            <span><strong>Total Debit:</strong> ${viewingEntry.totalDebit?.toFixed(2)}</span>
                                            <span><strong>Total Credit:</strong> ${viewingEntry.totalCredit?.toFixed(2)}</span>
                                            <Tag color={viewingEntry.totalDebit === viewingEntry.totalCredit ? 'success' : 'error'}>
                                                {viewingEntry.totalDebit === viewingEntry.totalCredit ? '✓ Balanced' : '✗ Unbalanced'}
                                            </Tag>
                                        </Space>
                                    </div>
                                )}
                                columns={[
                                    {
                                        title: 'Account',
                                        dataIndex: 'accountName',
                                        key: 'accountName',
                                    },
                                    {
                                        title: 'Debit',
                                        dataIndex: 'debit',
                                        key: 'debit',
                                        render: (value) => value > 0 ? `$${value.toFixed(2)}` : '-',
                                        className: 'amount-column'
                                    },
                                    {
                                        title: 'Credit',
                                        dataIndex: 'credit',
                                        key: 'credit',
                                        render: (value) => value > 0 ? `$${value.toFixed(2)}` : '-',
                                        className: 'amount-column'
                                    }
                                ]}
                            />
                        </div>

                        {viewingEntry.status === 'PENDING' && (
                            <div className="approval-section">
                                <Button
                                    type="primary"
                                    icon={<CheckCircleOutlined />}
                                    onClick={() => {
                                        handleStatusChange(viewingEntry.journalId, 'POSTED');
                                        setViewModalVisible(false);
                                    }}
                                    className="primary-soft-button"
                                >
                                    Approve Entry
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default JournalEntries;