import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginModel } from '../../model/Employee.model';
import { EmployeeService } from '../../services/employeeservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginObj: LoginModel = new LoginModel();


  employeeService = inject(EmployeeService)
  router = inject(Router)

  onLogin(){
    this.employeeService.onLogin(this.loginObj).subscribe({
      next:(result:any)=>{
        if(result.result){
          alert("eaaaa");
          localStorage.setItem('leaveUser',JSON.stringify(result.data) );
          this.router.navigateByUrl("/dashboard")
        } else {
          alert(result.message)
        }


      },

      error:()=>{
        alert('api error')


      }
    })
  }
    
  }

