import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Product } from './product/product';
import { ProductService } from '../../core/services/product/product-service';
import { IProduct } from '../../core/models/product.model';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [Product, RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  private _activatedRoute = inject(ActivatedRoute);
  categoryName: string = 'All Products';
  products!: IProduct[];

  ngOnInit(): void {
    this._activatedRoute.queryParams.subscribe((params) => {
      const categorySlug = params['category'];
      if (categorySlug) {
        this.categoryName = categorySlug;
        this.getProductByCategory(categorySlug)
      } else {
        this.categoryName = 'All Products';
        this.getAllProduct();
      }
    });
  }

  getAllProduct() {
    this._productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  getProductByCategory(slug: string) {
    this._productService.getProductByCategory(slug).subscribe({
      next: (res) => {
        this.products = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
