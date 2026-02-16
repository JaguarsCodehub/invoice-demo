export type InvoiceStatus = 'Paid' | 'Pending' | 'Draft' | 'Overdue';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
  dueDate: string;
}

export const invoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    customerName: 'Acme Corp',
    amount: 1250.00,
    status: 'Paid',
    date: '2023-10-01',
    dueDate: '2023-10-15',
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    customerName: 'Globex Inc',
    amount: 3400.50,
    status: 'Pending',
    date: '2023-10-05',
    dueDate: '2023-10-20',
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    customerName: 'Soylent Corp',
    amount: 850.00,
    status: 'Overdue',
    date: '2023-09-20',
    dueDate: '2023-10-04',
  },
  {
    id: '4',
    invoiceNumber: 'INV-004',
    customerName: 'Initech',
    amount: 2100.00,
    status: 'Draft',
    date: '2023-10-10',
    dueDate: '2023-10-25',
  },
  {
    id: '5',
    invoiceNumber: 'INV-005',
    customerName: 'Umbrella Corp',
    amount: 5000.00,
    status: 'Paid',
    date: '2023-10-02',
    dueDate: '2023-10-16',
  },
  {
    id: '6',
    invoiceNumber: 'INV-006',
    customerName: 'Stark Ind',
    amount: 15000.00,
    status: 'Pending',
    date: '2023-10-12',
    dueDate: '2023-10-26',
  },
  {
    id: '7',
    invoiceNumber: 'INV-007',
    customerName: 'Wayne Ent',
    amount: 450.00,
    status: 'Paid',
    date: '2023-10-08',
    dueDate: '2023-10-22',
  },
];
