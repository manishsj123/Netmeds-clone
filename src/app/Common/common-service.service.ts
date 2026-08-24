import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DilAdd } from 'src/assets/models/user';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {

  // public offer:DilAdd;

  public data1:any = new BehaviorSubject('');
  public data2:any = this.data1.asObservable();

  public auth1:any = new BehaviorSubject('');
  public auth2:any = this.auth1.asObservable();

  constructor(private ht:HttpClient) { }

  authgard(bol:boolean){
    
    this.auth1.next(bol);
  }

  getauthgard(){
    return this.auth2;
  }

  getdataoffer():Observable<DilAdd[]>{
    return this.ht.get<DilAdd[]>('http://localhost:3000/offers');
  }

  getodder(dat1:any){
    this.data1 = [...this.data1,dat1];
  }

  postaddressdata(dt:any){
    return this.ht.post('http://localhost:3000/Address',dt);
  }

  async getaddressdata():Promise<any>{
    try{
      return await this.ht.get('http://localhost:3000/Address').toPromise();
    }
    catch(error){
      error
    }
  }

  deleteaddressdata(dt1:any){
    return this.ht.delete('http://localhost:3000/Address/'+dt1.id);
  }

  updateaddressdata(dt2:any){
    console.log(dt2);
    return this.ht.put('http://localhost:3000/Address/'+dt2.id,dt2)
  }

  getaddforsub(){
    return this.ht.get('http://localhost:3000/Address');
  }
}
