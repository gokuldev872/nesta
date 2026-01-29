import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProductModel {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  constructor(private http: HttpClient) {}

  get products(): Observable<ProductModel[]> {
    return this.http.get<ProductModel[]>("https://fakestoreapi.com/products");
  }
}
