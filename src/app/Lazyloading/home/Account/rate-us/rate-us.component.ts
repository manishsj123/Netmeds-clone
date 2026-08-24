import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-rate-us',
  templateUrl: './rate-us.component.html',
  styleUrls: ['./rate-us.component.css'],
  providers: [MessageService]
})
export class RateUsComponent {
  constructor(private messageService: MessageService,){}
 public star1: boolean = false;
 public star2: boolean = false;
 public star3: boolean = false;
 public star4: boolean = false;
 public star5: boolean = false;
 public value:any;

 clickst1() {
    this.star1 = !this.star1;
  }

  clickst2() {
    this.star1 = !this.star1;
    this.star2 = !this.star2;
  }

  clickst3() {
    this.star1 = !this.star1;
    this.star2 = !this.star2;
    this.star3 = !this.star3;
  }

  clickst4() {
    this.star1 = !this.star1;
    this.star2 = !this.star2;
    this.star3 = !this.star3;
    this.star4 = !this.star4;
  }

  clickst5() {
    this.star1 = !this.star1;
    this.star2 = !this.star2;
    this.star3 = !this.star3;
    this.star4 = !this.star4;
    this.star5 = !this.star5;
  }

  sub(){
    this.messageService.add({ severity: 'success', summary: 'FeedBack Stored', detail: `Thanks for your feedback ` });
  }
}
