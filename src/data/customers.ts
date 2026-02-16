export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstin: string;
}

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Acme Corp',
    email: 'accounts@acme.com',
    phone: '+91 98765 43210',
    gstin: '27ABCDE1234F1Z5',
  },
  {
    id: '2',
    name: 'Globex Inc',
    email: 'billing@globex.com',
    phone: '+91 87654 32109',
    gstin: '27FGHIJ5678K1Z4',
  },
  {
    id: '3',
    name: 'Soylent Corp',
    email: 'finance@soylent.com',
    phone: '+91 76543 21098',
    gstin: '27KLMNO9012P1Z3',
  },
  {
    id: '4',
    name: 'Initech',
    email: 'peter@initech.com',
    phone: '+91 65432 10987',
    gstin: '27PQRST3456U1Z2',
  },
  {
    id: '5',
    name: 'Stark Industries',
    email: 'tony@stark.com',
    phone: '+91 54321 09876',
    gstin: '27UVWXY7890Z1Z1',
  },
];
