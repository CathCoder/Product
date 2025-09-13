import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { Counter1Component } from './counter1/counter1.component';
import { Counter2Component } from './counter2/counter2.component';
import { ProductlistComponent } from './productlist/productlist.component';
import { HttpClientModule } from '@angular/common/http';
 
 

@NgModule({
  declarations: [
    AppComponent,
    Counter1Component,
    Counter2Component,
    ProductlistComponent,
 
 
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  exports:[],
  
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
