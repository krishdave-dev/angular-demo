import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-card',
  imports: [CommonModule],
  templateUrl: './employee-card.html',
  styleUrl: './employee-card.css',
})
export class EmployeeCard {
  //Definite Assignment Assertion "!"
  @Input({required : true}) employee! : Employee;//! strict property initialization, it is like we telling ts that bro we know what im doing im gonna add data later trust me
  /*The @ symbol denotes a Decorator. Decorators are essentially functions that modify or add metadata to classes and properties.

At Compile Time (ng build / ng serve): Angular’s compiler (ngtsc) scans your TypeScript code. When it sees @Input(), it strips the decorator away and adds internal metadata to the component's definition configuration (stored inside an internal static property called ɵcmp).

The required: true check: Angular registers this property as a mandatory input. During application startup, before the component is even rendered, Angular checks the parent template. If the parent template tries to use <app-employee-card></app-employee-card> without passing [employee]="...", Angular throws a compile-time / template-type check error immediately, preventing a broken UI in production.

At Runtime: Angular sets up a data-binding setter. Every time the parent component changes the employee data, Angular’s Change Detection cycle detects it and pushes the new data directly into this property before ngOnInit fires. */

  //a clean method to get bootstrap badge classes based on status green/yellow/red
  getStatusBadgeClass(): string{
    switch(this.employee.status){
      case 'Active': return 'bg-success-subtle text-success';
      case 'On Leave': return 'bg-warning-subtle text-warning-emphasis';
      default: return 'bg-danger-subtle text-danger';
    }
  }
}
