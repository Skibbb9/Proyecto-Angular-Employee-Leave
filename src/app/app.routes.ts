import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Employee } from './pages/employee/employee';
import { Leave } from './pages/leave/leave';

export const routes: Routes = [

    {

        path:"", //No tiene nada por que queremos que lleve a la pagina principal
        redirectTo: 'login', //Nos redirije al Login
        pathMatch: 'full' //pathMatch: 'full' es una forma de decirle al enrutador: "solo activa esta ruta si la URL completa es exactamente igual a la que he especificado".
    },
    {
        path:"login", //Su función es mostrar un componente. Cuando el enrutador llega a la URL /login, esta ruta se activa y carga el componente Login en la pantalla. 
        component: Login
    },
    {
        path:"",
        component: Layout,
        children:[ //Le indica al enrutador que las rutas definidas dentro de este arreglo son rutas hijas y se cargarán dentro del componente Layout
            {
                path: 'dashboard',
                component: Dashboard
            },
            {

                path:"employee", //Esa ruta le indica a Angular que cuando el usuario navegue a la URL /employee, el enrutador debe cargar y mostrar el componente Employee.
                component: Employee
            },
            {
                path:"leaves",    
                component: Leave //Esta ruta le dice al enrutador de Angular que debe mostrar el componente Employee cuando la URL en el navegador sea /leaves.


            }

        ]
    }
];
