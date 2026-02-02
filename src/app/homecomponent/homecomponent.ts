import { Component } from '@angular/core';
import {Dummy} from "../dummy/dummy";
import { PracticeComponent } from '../practice-componet/practice-componet';
@Component({
  selector: 'app-homecomponent',
  imports: [Dummy , PracticeComponent ],
  templateUrl: './homecomponent.html',
  standalone: true,
  styleUrls: ['./homecomponent.css'],
})
export class Homecomponent {
  

}
