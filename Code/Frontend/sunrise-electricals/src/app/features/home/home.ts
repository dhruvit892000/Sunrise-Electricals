import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ProductCard } from '../../shared/components/product-card';
import { QuoteForm } from '../../shared/components/quote-form';
import { CatalogService } from '../../shared/services/catalog.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, MatCardModule, ProductCard, QuoteForm],
  templateUrl: './home.html',
})
export class Home {
  private readonly catalog = inject(CatalogService);

  readonly stats = this.catalog.stats;
  readonly brands = this.catalog.brands;
  readonly brandLogos = [
    { name: 'L&T', domain: 'larsentoubro.com' },
    { name: 'Siemens', domain: 'siemens.com' },
    { name: 'Hager', domain: 'hager.com' },
    { name: 'RR Kabel', domain: 'rrkabel.com' },
    { name: 'Polycab', domain: 'polycab.com' },
    { name: 'KEI', domain: 'kei-ind.com' },
    { name: 'Crompton', domain: 'crompton.co.in' },
    { name: 'Havells', domain: 'havells.com' },
    { name: 'Syska', domain: 'syska.co.in' },
  ] as const;
  readonly highlights = this.catalog.highlights;
  readonly categories = this.catalog.categories;
  readonly products = this.catalog.products;
  readonly priceLists = this.catalog.priceLists;
}
