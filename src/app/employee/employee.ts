import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
employees=[
  {id:1,name:'pankaj'},
  {id:2,name:'pratik'},
  {id:3,name:'shubham'},
  {id:4,name:'Tejas'},
  {id:5,name:'Tanvi'},
];
}
