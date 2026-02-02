import { Routes } from '@angular/router';
import {Student} from  './student/student';
import { RedirectUsingRouting } from './redirect-using-routing/redirect-using-routing';
import { Employee } from './employee/employee';
export const routes: Routes = [
    {path:'students' , component:Student},
    {path:'' , component:Student},
    {path:'new',component:RedirectUsingRouting},
    {path:'employeeList',component:Employee}
];
