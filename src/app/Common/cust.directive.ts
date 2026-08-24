import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCust]'
})
export class CustDirective {

  public flag:boolean = false;
  constructor(private cs:ElementRef) {
    this.cs.nativeElement.style.backgroundColor='#219fa2';
    this.cs.nativeElement.style.fontWeight = 600;
    this.cs.nativeElement.style.fontFamily = "'Lato', sans-serif";
    this.cs.nativeElement.style.border = 'none';

   }


  @HostListener('mouseover') onmouseover(){
    // this.cs.nativeElement.style.color='red';
  }
}

