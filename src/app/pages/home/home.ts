import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { ProductList } from '../../components/product-list/product-list';

@Component({
  selector: 'app-home',
  imports: [Hero, ProductList],
  template: `
    <app-hero></app-hero>
    <app-product-list></app-product-list>
  `,
})
export class Home {}
