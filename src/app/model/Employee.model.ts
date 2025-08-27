export class LoginModel{
    emailId: string;
    password: string;

    constructor(){
        this.emailId = "";
        this.password = "";
    }
}

export interface APIResponseModel {
    message: string;
    result: boolean;
    data: any;


}

export interface EmployeeList{
    
    "employeeId": number;
      "employeeName": string;
      "deptId": number;
      "deptName": string;
      "contactNo":  string;
      "emailId":  string;
      "role":  string;
    
}
//Su proposito es servir como estructura de datos que representa el login es una buena practica agregar esto