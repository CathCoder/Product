import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CounterService {

  count =0;

  Increase(){
    this.count++
  }

  Decrease(){
    this.count--;
  }
}
