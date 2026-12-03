import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatUsdAsKhr } from '../../utils/currency';

@Component({
  imports: [RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  slug = input.required<string>();
  image = input.required<string>();
  title = input.required<string>();
  subtext = input.required<string>();
  price = input.required<string>();
  badge = input<string>();
  badgeColor = input<string>();

  readonly formatUsdAsKhr = formatUsdAsKhr;
}
