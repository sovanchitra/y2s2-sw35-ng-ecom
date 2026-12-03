import { Pipe, PipeTransform } from '@angular/core';
import { formatUsdAsKhr } from '../utils/currency';

@Pipe({
  name: 'usdToKhr',
})
export class UsdToKhrPipe implements PipeTransform {
  transform(usd: number): string {
    return formatUsdAsKhr(usd);
  }
}
