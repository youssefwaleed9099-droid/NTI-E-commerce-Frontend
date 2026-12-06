import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Product } from '../product/product';
import { ProductService } from '../../../core/services/product/product-service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';

@Component({
  imports: [Product],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private _productService = inject(ProductService);
  private _activatedRoute = inject(ActivatedRoute);
  private _id!: string;
  private _cdr = inject(ChangeDetectorRef);
  myProduct!: IProduct;
  staticURL = env.staticURL;

  ngOnInit(): void {
    const _id = this._activatedRoute.snapshot.paramMap.get('id');
    if (_id) {
      this._productService.getProductById(_id).subscribe({
        next: (res) => {
          this.myProduct = res.data;
          this._cdr.detectChanges();
          console.log(this.myProduct);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
