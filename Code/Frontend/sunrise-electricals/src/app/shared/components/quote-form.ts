import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CatalogService } from '../services/catalog.service';
import { ProductItem } from '../models/catalog.models';

@Component({
  selector: 'app-quote-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './quote-form.html',
})
export class QuoteForm {
  private readonly catalog = inject(CatalogService);
  private readonly fb = inject(FormBuilder);

  readonly sku = input('');
  readonly product = input<ProductItem | null>(null);
  readonly submitted = signal(false);

  readonly categories = this.catalog.categories;

  readonly form = this.fb.nonNullable.group({
    company: ['', Validators.required],
    contactName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    category: [''],
    sku: [''],
    quantity: [''],
    message: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const product = this.product();
      const sku = this.sku();

      if (product) {
        const specificationSummary = product.specifications
          .map((specification) => `${specification.label}: ${specification.value}`)
          .join('\n');

        this.form.patchValue({
          category: product.category,
          sku: product.sku,
          message: [
            `Product: ${product.name}`,
            `Brand: ${product.brand}`,
            `Catalogue number: ${product.sku}`,
            'Specifications:',
            specificationSummary,
            '',
            'Please share your price and availability.',
          ].join('\n'),
        });
      } else if (sku && this.form.controls.sku.value !== sku) {
        this.form.controls.sku.setValue(sku);
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.set(true);
    this.form.reset();
  }
}
