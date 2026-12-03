import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PRODUCTS } from '../../data/products';
import { UsdToKhrPipe } from '../../pipes/usd-to-khr.pipe';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe, UpperCasePipe, UsdToKhrPipe],
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly product = computed(() => PRODUCTS.find((item) => item.slug === this.slug()));
}
