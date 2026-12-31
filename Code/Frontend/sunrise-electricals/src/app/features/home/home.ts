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
    { name: 'L&T', image: 'assets/images/L&T.png' },
    { name: 'Siemens', image: 'assets/images/siemens.png' },
    { name: 'Hager', image: 'assets/images/hager.jpg' },
    { name: 'RR Kabel', image: 'assets/images/RR Kabel.png' },
    { name: 'Polycab', image: 'assets/images/Polycab.png' },
    { name: 'KEI', image: 'assets/images/KEI.png' },
    { name: 'Crompton', image: 'assets/images/Crompton.png' },
    { name: 'Havells', image: 'assets/images/Havells.png' },
    { name: 'Syska', image: 'assets/images/Syska.jpg' },
  ] as const;
  readonly highlights = this.catalog.highlights;
  readonly categories = this.catalog.categories;
  readonly products = this.catalog.products;
  readonly priceLists = this.catalog.priceLists;
}
