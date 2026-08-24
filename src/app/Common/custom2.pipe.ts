import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom2',
  pure: false
})
export class Custom2Pipe implements PipeTransform {

  transform(value:any, ...args: any[]): any {
    return `₹`+value;
  }

}
