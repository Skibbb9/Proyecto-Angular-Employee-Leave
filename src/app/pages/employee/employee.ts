
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { EmployeeService } from '../../services/employeeservice';
import { APIResponseModel, EmployeeList } from '../../model/Employee.model';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css'] 
})
export class Employee implements OnInit {

  employeeService = inject(EmployeeService);

  employeeList: EmployeeList[] = [];

  @ViewChild('newModal') newModal!: ElementRef;

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees() {
    this.employeeService.getAllEmployee().subscribe({
      next: (response: APIResponseModel) => {
        if (response.result) {
          this.employeeList = response.data;
        }
      },
      error: () => { }
    });
  }

  openModal() {
    if (this.newModal) {
      this.newModal.nativeElement.style.display = 'block';
    }
  }

  closeModal() {
    if (this.newModal) {
      this.newModal.nativeElement.style.display = 'none';
    }
  }
}