export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  imageUrl: string;
  status: 'Active' | 'On Leave' | 'Terminated';
}