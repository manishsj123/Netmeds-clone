import { Component, ViewChild } from '@angular/core';
import { NgbCarouselConfig } from '@ng-bootstrap/ng-bootstrap';
import {  map,pipe } from 'rxjs';
import { CommonServiceService } from 'src/app/Common/common-service.service';
import { OffersComponent } from '../../offers/offers.component';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-my-subscription',
  templateUrl: './my-subscription.component.html',
  styleUrls: ['./my-subscription.component.css'],
  providers: [MessageService]
})
export class MySubscriptionComponent {

  public price : any = '600.00';
  public  value: number = 50;
  public dis:boolean = false;
  public addfname:any;
  public fildata :any;


	constructor(public config: NgbCarouselConfig,private ss:CommonServiceService,private messageService: MessageService) {
		config.interval = 10000;
		config.wrap = false;
		config.keyboard = false;
		config.pauseOnHover = false;
	}

	


	ngOnInit() {
		this.fildata = this.ss.getaddforsub().pipe(
		  map((data: any) => data.map((item:any) => item.fname)),
		);
	
		this.fildata.subscribe({
		  next: (res: any[]) => {
			console.log(res);
		  }
		});
	  }


	selvalue(val:number){
		this.price = val;
	}

	get0(){
		this.value = 0;
		this.price = '600.00'
		this.dis = true;
	}

	get50(){
		this.value = 50;
		this.price = '1,200.00'
		this.dis = true;
	}

	get100(){
		this.value = 100;
		this.price = '2,000.00'
		this.dis = true;
	}

	Showdt(){
		this.messageService.add({ severity: 'success', summary: `Subscription created ₹ ${this.price}`, detail: `Thanks for creat subscription ` });
	}
	
}
