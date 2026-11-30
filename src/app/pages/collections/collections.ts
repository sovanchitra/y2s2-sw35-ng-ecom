import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-collections',
  imports: [RouterLink],
  template: `
    <section class="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div class="max-w-2xl mb-12">
        <h1 class="text-4xl font-bold tracking-tight text-stone-900 mb-3">Plant Collections</h1>
        <p class="text-stone-500 text-lg">
          Curated groupings to match your light, space, and lifestyle.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <a
          routerLink="/shop"
          class="group block bg-white border border-stone-200 rounded-2xl p-8 hover:border-green-700 transition-colors"
        >
          <span class="text-xs font-semibold uppercase tracking-wider text-green-700">Easy Care</span>
          <h2 class="text-2xl font-bold text-stone-900 mt-2 mb-3 group-hover:text-green-700 transition-colors">
            Beginner Friendly
          </h2>
          <p class="text-stone-500 text-sm">
            Low-maintenance favorites like Snake Plant, ZZ Plant, and Heartleaf Philodendron.
          </p>
        </a>

        <a
          routerLink="/shop"
          class="group block bg-white border border-stone-200 rounded-2xl p-8 hover:border-green-700 transition-colors"
        >
          <span class="text-xs font-semibold uppercase tracking-wider text-green-700">Safe Home</span>
          <h2 class="text-2xl font-bold text-stone-900 mt-2 mb-3 group-hover:text-green-700 transition-colors">
            Pet Friendly
          </h2>
          <p class="text-stone-500 text-sm">
            Non-toxic greenery including Spider Plant, Calathea, and Boston Fern.
          </p>
        </a>

        <a
          routerLink="/shop"
          class="group block bg-white border border-stone-200 rounded-2xl p-8 hover:border-green-700 transition-colors"
        >
          <span class="text-xs font-semibold uppercase tracking-wider text-green-700">Statement</span>
          <h2 class="text-2xl font-bold text-stone-900 mt-2 mb-3 group-hover:text-green-700 transition-colors">
            Tropical Giants
          </h2>
          <p class="text-stone-500 text-sm">
            Bold focal-point plants like Monstera Deliciosa, Fiddle Leaf Fig, and Bird of Paradise.
          </p>
        </a>
      </div>
    </section>
  `,
})
export class Collections {}
