import { Routes } from '@angular/router';
import { CareGuide } from './pages/care-guide/care-guide';
import { Collections } from './pages/collections/collections';
import { Home } from './pages/home/home';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Shop } from './pages/shop/shop';

export const routes: Routes = [
  { path: '', component: Home, title: 'Leafy. | Indoor Plants' },
  { path: 'shop', component: Shop, title: 'Shop | Leafy.' },
  { path: 'collections', component: Collections, title: 'Collections | Leafy.' },
  { path: 'care-guide', component: CareGuide, title: 'Care Guide | Leafy.' },
  { path: 'products/:slug', component: ProductDetail, title: 'Plant Details | Leafy.' },
  { path: '**', redirectTo: '' },
];
