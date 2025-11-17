import {
  AfterViewInit,
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';

import { Product } from '../../../shared/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent implements OnInit, AfterViewInit {
  displayedColumns = ['name', 'category', 'price', 'actions'];
  dataSource = new MatTableDataSource<Product>([]);
  total = 0;
  pageSize = 10;
  pageSizeOptions = [5, 10, 20];

  searchTerm = '';
  selectedCategory = '';
  categories: { id: number; name: string }[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.list().subscribe((cats) => {
      this.categories = cats;
    });
  }

  loadProducts(): void {
    const page = this.paginator ? this.paginator.pageIndex + 1 : 1;
    const limit = this.paginator ? this.paginator.pageSize : this.pageSize;

    this.productService
      .list({
        page,
        limit,
        sortBy: this.sort?.active === 'price' ? 'price' : undefined,
        sortOrder: (this.sort?.direction as 'asc' | 'desc') || 'asc',
        search: this.searchTerm,
        category: this.selectedCategory,
      })
      .subscribe((res) => {
        this.dataSource.data = res.data;
        this.total = res.total;
      });
  }

  onSearchChange(): void {
    if (this.paginator) this.paginator.pageIndex = 0;
    this.loadProducts();
  }

  onCategoryChange(): void {
    if (this.paginator) this.paginator.pageIndex = 0;
    this.loadProducts();
  }

  onPageChange(): void {
    this.loadProducts();
  }

  onSortChange(): void {
    this.loadProducts();
  }

  downloadReport(): void {
    this.productService.downloadReport().subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'products.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  onDelete(product: Product): void {
    if (!confirm(`Delete product ${product.name}?`)) return;
    this.productService.delete(product.id).subscribe(() => {
      this.loadProducts();
    });
  }
}
