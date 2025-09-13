  import { Component, OnInit } from '@angular/core';
  import { Product, ProductService } from '../product.service';

  @Component({
    selector: 'app-productlist',
    templateUrl: './productlist.component.html',
    styleUrls: ['./productlist.component.css']
  })
  export class ProductlistComponent implements OnInit {
  products : Product[] =[];
  constructor(  private productService:ProductService){}
  
  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct():void{
    this.productService.getProducts().subscribe({
      next : (data) => this.products =data,
      error : (err) => console.error("Error Fetching Prdouct",err)
    })
  }


  }
