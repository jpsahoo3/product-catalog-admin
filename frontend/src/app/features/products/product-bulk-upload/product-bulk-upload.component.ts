import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-bulk-upload',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule],
  templateUrl: './product-bulk-upload.component.html',
})
export class ProductBulkUploadComponent {
  selectedFile?: File;
  uploading = false;
  message = '';

  constructor(private productService: ProductService) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.message = '';
    }
  }

  upload() {
    if (!this.selectedFile) {
      this.message = 'Please select a CSV file';
      return;
    }
    this.uploading = true;
    this.productService.bulkUpload(this.selectedFile).subscribe({
      next: () => {
        this.message = 'Bulk upload completed';
        this.uploading = false;
      },
      error: () => {
        this.message = 'Error uploading file';
        this.uploading = false;
      },
    });
  }
}
