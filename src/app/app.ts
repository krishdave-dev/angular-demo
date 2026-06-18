import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from '../models/employee.model';
import { EmployeeCard } from './employee-card/employee-card';

@Component({
  selector: 'app-root',
  imports: [EmployeeCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
mockEmployee: Employee = {
  id: 1,
  name: 'Sarah Jenkins',
  role: 'Senior Frontend Engineer',
  department: 'Product & Engineering',
  email: 'sarah.j@company.com',
  imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  status: 'Terminated'
};}
