import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-care-guide',
  imports: [RouterLink],
  template: `
    <section class="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <div class="max-w-2xl mb-12">
        <h1 class="text-4xl font-bold tracking-tight text-stone-900 mb-3">Plant Care Guide</h1>
        <p class="text-stone-500 text-lg">
          Simple fundamentals to help your indoor plants thrive year-round.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6 mb-12">
        <div class="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 class="text-lg font-bold text-stone-900 mb-2">Light</h2>
          <p class="text-stone-500 text-sm">
            Most tropical houseplants prefer bright, indirect sunlight near an east- or south-facing
            window without harsh midday rays.
          </p>
        </div>
        <div class="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 class="text-lg font-bold text-stone-900 mb-2">Watering</h2>
          <p class="text-stone-500 text-sm">
            Check the top 1–2 inches of soil before watering. Overwatering is the most common issue
            for indoor plants.
          </p>
        </div>
        <div class="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 class="text-lg font-bold text-stone-900 mb-2">Humidity</h2>
          <p class="text-stone-500 text-sm">
            Ferns and Calatheas appreciate higher humidity; grouping plants together or using a
            pebble tray helps naturally.
          </p>
        </div>
        <div class="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 class="text-lg font-bold text-stone-900 mb-2">Soil &amp; Drainage</h2>
          <p class="text-stone-500 text-sm">
            Always choose pots with drainage holes and well-aerated potting mix so roots can breathe.
          </p>
        </div>
      </div>

      <a
        routerLink="/shop"
        class="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-medium transition-colors"
      >
        Browse all plants
      </a>
    </section>
  `,
})
export class CareGuide {}
