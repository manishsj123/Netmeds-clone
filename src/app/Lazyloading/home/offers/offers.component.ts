import { Clipboard } from '@angular/cdk/clipboard';
import { Component } from '@angular/core';
import { CommonServiceService } from 'src/app/Common/common-service.service';
import { ConfirmEventType, ConfirmationService, MessageService } from 'primeng/api';
import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-offers',
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.css'],
  providers: [ConfirmationService, MessageService]
})
export class OffersComponent {
  public data1: any;
  public btnname: any;
  public btnname1: any = 'Add Offer'
  public btnname2: any = "Remove Offer";
  public sample: any;
  public btnckeck: boolean = false;
  public authtodiliver:boolean = false;

  constructor(
    private ss: CommonServiceService, 
    private clip: Clipboard, 
    private messageService: MessageService, 
    private confirmationService: ConfirmationService,
    private rout:Router,
    ) { }

  ngOnInit() {
    this.ss.getdataoffer().subscribe({
      next: (res: any) => {
        console.log(res);
        this.data1 = res;
      },
      error: (er: any) => {
        console.log(er);
      }
    })
  }

  Copydt(data: any) {
    this.clip.copy(data);
  }

  btnpor(data2: any) {
    this.btnname1 = this.btnname2;
  }

  addwish(data: any) {
    // this.viewdata = data;
    this.sample = data === this.sample ? '' : data;
    this.btnckeck = !this.btnckeck;
    this.messageService.add({ severity: 'success', summary: 'Offer added', detail: `${data.proname} Offer addded plese select dilevry address` });
    this.authtodiliver = true;
    this.ss.authgard(this.authtodiliver);
    setTimeout(() => {
      this.rout.navigate(['home/delivery']);
    }, 1500);

  }


}
