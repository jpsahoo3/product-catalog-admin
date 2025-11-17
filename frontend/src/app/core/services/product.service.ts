import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../shared/models/product.model';

export interface ProductQuery {
  page?: number;
  limit?: number;
  sortBy?: 'price';
  sortOrder?: 'asc' | 'desc';
  search?: string;
  category?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = '/api/products';

  constructor(private http: HttpClient) {}

  list(query: ProductQuery): Observable<{
    data: Product[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }> {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http.get<any>(this.baseUrl, { params });
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  create(payload: {
    name: string;
    price: number;
    image_url?: string;
    categoryId: number;
  }): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, payload);
  }

  update(
    id: number,
    payload: { name?: string; price?: number; image_url?: string; categoryId?: number }
  ): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  bulkUpload(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/bulk`, formData);
  }

  downloadReport(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/report`, {
      responseType: 'blob'
    });
  }
}
