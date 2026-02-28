// Invoice Types
export type InvoiceItem = {
    itemName: string;
    quantity: number;
    price: number;
    total?: number;  // Computed field
}

export type Invoice = {
    _id: string;
    invoiceNumber: string;
    discount: number;
    taxRate: number;
    items: InvoiceItem[];
    totalAmount: number;
    createdAt?: string;
    status?: 'paid' | 'pending' | 'overdue';
    customerName?: string;
    customerEmail?: string;
}

export type InvoiceFormData = {
    invoiceNumber: string;
    discount: number;
    taxRate: number;
    items: InvoiceItem[];
    totalAmount: number;
    createdAt?: string;
    status?: 'paid' | 'pending' | 'overdue';
    customerName?: string;
    customerEmail?: string;
}

// User Types (existing)
export type User = {
    _id: string;
    userName: string;
    email: string;
    role: string;
    status: string;
    lastActive?: string;
}

// Account Types (existing)
export type Account = {
    _id: string;
    accountCode: string;
    accountName: string;
    accountType: string;
    balance?: number;
    createdAt?: string;
}