import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { Product } from '../../../shared/models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent implements OnInit {
  isEdit = false;
  productId?: number;

  model: {
    name: string;
    price: number | null;
    image_url?: string;
    categoryId: number | null;
  } = {
    name: '',
    price: null,
    image_url: '',
    categoryId: null,
  };

  categories: { id: number; name: string }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.categoryService.list().subscribe((cats) => {
      this.categories = cats;
    });

    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.isEdit = true;
        this.productId = +params['id'];
        this.loadProduct(this.productId!);
      }
    });
  }

  loadProduct(id: number) {
    this.productService.get(id).subscribe((product: Product) => {
      this.model = {
        name: product.name,
        price: +product.price,
        image_url: product.image_url,
        categoryId: product.category?.id || null,
      };
    });
  }

  save() {
    if (!this.model.name || this.model.price == null || !this.model.categoryId) {
      return;
    }

    const payload = {
      name: this.model.name,
      price: this.model.price,
      image_url: this.model.image_url,
      categoryId: this.model.categoryId,
    };

    if (this.isEdit && this.productId) {
      this.productService.update(this.productId, payload).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.create(payload).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/products']);
  }
}
