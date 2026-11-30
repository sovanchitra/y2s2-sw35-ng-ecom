import { Component } from '@angular/core';
import { ProductList } from '../../components/product-list/product-list';

@Component({
  selector: 'app-shop',
  imports: [ProductList],
  template: `
    <div class="pt-20">
      <app-product-list></app-product-list>
    </div>
  `,
})
export class Shop {}
