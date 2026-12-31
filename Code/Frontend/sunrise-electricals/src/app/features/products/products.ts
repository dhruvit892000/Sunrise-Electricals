import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProductCard } from '../../shared/components/product-card';
import { CatalogService } from '../../shared/services/catalog.service';

@Component({
  selector: 'app-products',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ProductCard,
    RouterLink,
  ],
  templateUrl: './products.html',
})
export class Products {
  private readonly catalog = inject(CatalogService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly search = new FormControl('', { nonNullable: true });
  readonly brand = new FormControl('all', { nonNullable: true });
  readonly category = new FormControl('all', { nonNullable: true });
  readonly sort = new FormControl('default', { nonNullable: true });

  readonly searchValue = toSignal(this.search.valueChanges, {
    initialValue: this.search.value,
  });

  readonly brandValue = toSignal(this.brand.valueChanges, {
    initialValue: this.brand.value,
  });

  readonly categoryValue = toSignal(this.category.valueChanges, {
    initialValue: this.category.value,
  });

  readonly sortValue = toSignal(this.sort.valueChanges, {
    initialValue: this.sort.value,
  });

  readonly brands = this.catalog.productBrands();
  readonly categories = this.catalog.productCategories();

  readonly filteredProducts = computed(() => {
    const products = this.catalog.filterProducts(
      this.searchValue(),
      this.brandValue(),
      this.categoryValue(),
    );

    const sortedProducts = [...products];

    switch (this.sortValue()) {
      case 'name-asc':
        return sortedProducts.sort((a, b) =>
          a.name.localeCompare(b.name),
        );

      case 'name-desc':
        return sortedProducts.sort((a, b) =>
          b.name.localeCompare(a.name),
        );

      case 'brand-asc':
        return sortedProducts.sort((a, b) =>
          a.brand.localeCompare(b.brand),
        );

      case 'availability':
        return sortedProducts.sort(
          (a, b) =>
            this.availabilityRank(a.availability) -
            this.availabilityRank(b.availability),
        );

      default:
        return sortedProducts;
    }
  });

  readonly resultCount = computed(() => this.filteredProducts().length);

  private syncingFromUrl = false;

  readonly selectedBrandTitle = computed(() =>
    this.brandValue() === 'all'
      ? 'Electrical products for industrial procurement'
      : `Explore ${this.brandValue()} products`,
  );

  constructor() {
    /*
     * Keep the form controls in sync with URL changes, including
     * navigation between brand logos while already on /products.
     */
    this.route.queryParamMap.subscribe((params) => {
      this.syncingFromUrl = true;

      const brand = params.get('brand') ?? 'all';
      const category = params.get('category') ?? 'all';
      const sort = params.get('sort') ?? 'default';
      const validSortValues = [
        'default',
        'name-asc',
        'name-desc',
        'brand-asc',
        'availability',
      ];

      this.search.setValue(params.get('search') ?? '');
      this.brand.setValue(this.brands.includes(brand) ? brand : 'all');
      this.category.setValue(this.categories.includes(category) ? category : 'all');
      this.sort.setValue(validSortValues.includes(sort) ? sort : 'default');

      this.syncingFromUrl = false;
    });

    this.search.valueChanges.subscribe(() => {
      if (!this.syncingFromUrl) this.updateQueryParams();
    });

    this.brand.valueChanges.subscribe(() => {
      if (!this.syncingFromUrl) this.updateQueryParams();
    });

    this.category.valueChanges.subscribe(() => {
      if (!this.syncingFromUrl) this.updateQueryParams();
    });

    this.sort.valueChanges.subscribe(() => {
      if (!this.syncingFromUrl) this.updateQueryParams();
    });
  }

  clearFilters(): void {
    this.syncingFromUrl = true;
    this.search.setValue('');
    this.brand.setValue('all');
    this.category.setValue('all');
    this.sort.setValue('default');
    this.syncingFromUrl = false;

    this.updateQueryParams();
  }

  private availabilityRank(
    availability: 'In Stock' | 'Made to Order' | 'Limited' | 'Check Availability',
  ): number {
    switch (availability) {
      case 'In Stock':
        return 1;

      case 'Limited':
        return 2;

      case 'Made to Order':
        return 3;

      case 'Check Availability':
        return 4;

      default:
        return 99;
    }
  }

  private updateQueryParams(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: this.search.value.trim() || null,
        brand: this.brand.value !== 'all' ? this.brand.value : null,
        category: this.category.value !== 'all' ? this.category.value : null,
        sort: this.sort.value !== 'default' ? this.sort.value : null,
      },
      replaceUrl: true,
    });
  }
}