import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { CommonServiceService } from './common-service.service';

@Injectable({
  providedIn: 'root'
})
export class GforDiliveryGuard implements CanActivate {
  public flag:boolean = true;
  constructor(private ss:CommonServiceService) {}

  // this.ss.getauthgard().subscribe({
  //   next:(res:any)=>{
  //     console.log(res);
  //     this.flag = res;
  //   }
  // })


  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      this.ss.getauthgard().subscribe({
        next:(res:boolean)=>{
          // console.log(this.flag);
          if(res){
            this.flag = true;
          }
        }
      })
      return this.flag;
  }
  
}
