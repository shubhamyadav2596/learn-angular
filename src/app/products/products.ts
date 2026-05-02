import { Component, signal, effect } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  search = signal('');

  products = signal<string[]>(['phone', 'laptop', 'tablet', 'monitor', 'keyboard']);

  filteredProducts = signal<string[]>(this.products());

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    // URL to signal
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(params.get('search') || '');
    });

    // signal to UI update
    effect(() => {
      const value = this.search().toLowerCase();
      this.filteredProducts.set(
        this.products().filter((p) => p.toLowerCase().includes(value)),
      );
    });
  }

  updateURL= () => {
    this.router.navigate([], {
      queryParams: { search: this.search() }
    });
  }
}
