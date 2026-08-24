import { Component, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CommonServiceService } from 'src/app/Common/common-service.service';
import { NavbarComponent } from '../../navbar/navbar.component';
import { ConfirmEventType, ConfirmationService, MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-delivery-address',
  templateUrl: './delivery-address.component.html',
  styleUrls: ['./delivery-address.component.css'],
  providers: [ConfirmationService, MessageService]
})
export class DeliveryAddressComponent {
  public value: any;
  public formdata: any;
  public alldata: any = [];
  public count: any = 1;
  public vaalidflag: boolean = true;
  public givcol1: boolean = false;
  public givcol2: boolean = false;
  public sample6: any;
  public sendadd: any;
  public seladd:boolean = true;
  public selbtn:boolean = false;
  public seladddress:any;
  @ViewChild(NavbarComponent) address: any

  constructor(private fb: FormBuilder, 
    private ss: CommonServiceService,
    private messageService: MessageService, 
    private confirmationService: ConfirmationService,
    private rout:Router
    ) {
    this.formdata = this.fb.group({
      id: [''],
      pincode: ['', Validators.required],
      state: [''],
      city: [''],
      fname: [''],
      lname: [''],
      addre: [''],
      lmark: [''],
      pnum: ['+91- ']
    })



  }


  confirm1() {
    this.confirmationService.confirm({
      message: 'Are you sure that you want to proceed?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.messageService.add({ severity: 'success', summary: 'Confirmed', detail: 'Your address is updated' });
        this.ss.updateaddressdata(this.formdata.value).subscribe({
          next: (xx: any) => {
            console.log(xx);
            this.showedtabdata();

          },
          error: (rr: any) => {
            console.log(rr);
          }

        })
      },
      reject: (type: any) => {
        switch (type) {
          case ConfirmEventType.REJECT:
            this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'Address not updated' });
            break;
          case ConfirmEventType.CANCEL:
            this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You cancelled process' });
            break;
        }
      }
    });
  }

  Ondelete(data22: any) {
    this.confirmationService.confirm({
      message: `Do you want to delete this record <br> ${data22.fname}  ${data22.lname} 
        ${data22.pnum} `,
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.messageService.add({ severity: 'error', summary: 'Confirmed', detail: `Record deleted ${data22.fname}  ${data22.lname}  ${data22.pnum} ` });

        this.ss.deleteaddressdata(data22).subscribe({
          next: (nx: any) => {
            console.log(nx);
            this.showedtabdata();
          },
          error: (ree: any) => {
            console.log(ree);
          }
        })
      },
      reject: (type: any) => {
        switch (type) {
          case ConfirmEventType.REJECT:
            this.messageService.add({ severity: 'info', summary: 'Rejected', detail: 'You have rejected' });
            break;
          case ConfirmEventType.CANCEL:
            this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You cancelled process' });
            break;
        }
      }
    });
  }




  ngOnInit() {
    this.showedtabdata();
  }

  get r() {
    return this.formdata.controls;
  }

  getdata() {

    if (this.formdata.value.id == 0) {
      if (this.formdata.invalid) {
        this.vaalidflag = true;
      }
      else {
        const allformdata = this.formdata.value;
        this.postdata(allformdata);
      }
    } else {
      console.log(this.formdata.value);
      // this.ss.updateaddressdata(this.formdata.value).subscribe({
      //   next: (xx: any) => {
      //     console.log(xx);
      //     this.showedtabdata();

      //   },
      //   error: (rr: any) => {
      //     console.log(rr);
      //   }

      // })
      this.confirm1();
    }

    this.formdata.value.reset();

  }

  postdata(data1: any) {
    this.ss.postaddressdata(data1).subscribe({
      next: (res: any) => {
        console.log(res);
        this.alldata.push(res);
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  Ondel(data2: any) {
    console.log(data2);

    if (confirm('Sure want to delete address')) {
      this.ss.deleteaddressdata(data2).subscribe({
        next: (nx: any) => {
          console.log(nx);
          this.showedtabdata();
        },
        error: (ree: any) => {
          console.log(ree);
        }
      })
    }


  }


  showedtabdata() {
    this.ss.getaddressdata().then((res: any) => {
      this.alldata = res;
    })
      .catch((err: any) => {
        console.log(err);
      })
  }

  OnUp(data3: any) {
    this.formdata.patchValue({ ...data3 })
  }

  chekadd(data: any) {
    if (this.alldata.index == data.index) {
      this.givcol1 = !this.givcol1;
    }
  }


  addwish(data: any) {
    console.log(data);
    this.sendadd = data;
    this.sample6 = data === this.sample6 ? '' : data;
    this.seladd = !this.seladd;
    this.selbtn = !this.selbtn;
    this.seladddress = data;
  }

  ngAfterViewInit() {
    // this.address.datachild = this.sendadd;
  }

  onpro(){
    this.messageService.add({ severity: 'success', summary: 'Address added', detail: `${this.seladddress.fname} ${this.seladddress.lname} ${this.seladddress.pnum}
     Offer addded plese select dilevry address` });
    setTimeout(()=>{
      this.rout.navigate(['home/mysubscription'])
    },1500);
  }
}
