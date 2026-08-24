import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {

  public opetions: any = [
    'Incomplete/Partial Order',
    'New Drug/ Product enquiry / New strength',
    'Order Not Received',
    'Payment Issues',
    'Upload Prescription Issues',
    'Website Issues',
    'Online Doctor Consultation',
    'Diagnostic Related',
    'Want to Return my Order'
  ];
  public val1: any;
  public val2: any;
  public val3:any;
  public checkright:boolean = false;
  public incvalue:boolean = false;
  

  constructor(){
    this.getran();
    
  }

  getran(){
    const arr =  [0,1,2,3,4,5,6,7,8,9];
    this.val1 = Math.floor(Math.random() * arr.length);
    this.val2 = Math.floor(Math.random() * arr.length);
    console.log(this.val1);
    console.log(this.val2);
  }

  check(){
    const button = document.getElementById('checkbtn');
    let addition = this.val1+this.val2;
    if(addition == this.val3){
      console.log("Hello");
      this.checkright = true;
      this.incvalue=false;
      }else{
        this.incvalue=true;
        this.checkright = false;
      }
  }

  ranchange(){
    const arr =  [0,1,2,3,4,5,6,7,8,9];
    this.val1 = Math.floor(Math.random() * arr.length);
    this.val2 = Math.floor(Math.random() * arr.length);
  }
}
