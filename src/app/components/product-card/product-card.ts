import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsdToKhrPipe } from '../../pipes/usd-to-khr.pipe';

@Component({
  imports: [RouterLink, CurrencyPipe, UpperCasePipe, UsdToKhrPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  slug = input.required<string>();
  image = input.required<string>();
  title = input.required<string>();
  subtext = input.required<string>();
  price = input.required<number>();
  badge = input<string>();
  badgeColor = input<string>();
}
