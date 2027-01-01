import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { QuoteForm } from '../../shared/components/quote-form';
import { CatalogService } from '../../shared/services/catalog.service';

@Component({
  selector: 'app-quote',
  imports: [QuoteForm],
  templateUrl: './quote.html',
})
export class Quote {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CatalogService);

  readonly sku = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('sku') ?? '')),
    { initialValue: this.route.snapshot.queryParamMap.get('sku') ?? '' },
  );

  private readonly productSlug = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('product') ?? '')),
    { initialValue: this.route.snapshot.queryParamMap.get('product') ?? '' },
  );

  readonly selectedProduct = computed(() => {
    const slug = this.productSlug();
    return slug ? this.catalog.productBySlug(slug) ?? null : null;
  });
}
