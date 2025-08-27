import { HttpClient } from '@angular/common/http'; //Importamos lo que nos va a ayudar a hacer peticiones
import { Injectable } from '@angular/core'; //Esto es para que sea un servicio inyectable
import { Observable } from 'rxjs';
import { APIResponseModel } from '../model/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) {}
  
  onLogin(obj:any){
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login", obj)
  }

  getAllEmployee() :Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees");
  }

}

