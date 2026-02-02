import { Component, signal } from '@angular/core';
import { Homecomponent } from './homecomponent/homecomponent';
import {Student} from './student/student';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { FormsModule } from '@angular/forms';
//import { RedirectUsingRouting } from './redirect-using-routing/redirect-using-routing';
import {Employee} from './employee/employee'
 
@Component({
  selector: 'app-root',
  imports: [RouterModule,Homecomponent,Student,
    //RedirectUsingRouting
   Employee
     ],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrls: ['./app.css']
})
export class App {
 // protected readonly title = signal('Practice');
}