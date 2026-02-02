import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PracticeComponent } from '../practice-componet/practice-componet';

@Component({
  selector: 'app-dummy',
  imports: [CommonModule ,PracticeComponent],
  standalone:true,
  templateUrl: './dummy.html',
  styleUrls: ['./dummy.css'],
})
export class Dummy implements OnInit {

  // public Dummy(private http:HttpClient){}
  http=inject(HttpClient);
  apiData:any=[];
  private url="https://jsonplaceholder.typicode.com/posts";
//  public message :string="";
//  textcolor="blue";
ngOnInit(): void {
 // this.showValue();
 this.responseData();
}

// showValue(){
// this.message='This message from dummy dummy component';
// } 
// clearMessage(){
//   this.message="";
// }
responseData(){
   this.http.get(this.url).subscribe((res)=>{this.apiData=res;
    console.log("Api data is ="+this.apiData)
});
}
}
