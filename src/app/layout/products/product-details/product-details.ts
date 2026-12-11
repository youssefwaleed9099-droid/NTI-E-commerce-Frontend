import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Product } from '../product/product';
import { ProductService } from '../../../core/services/product/product-service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { CartService } from '../../../core/services/cart/cart-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [Product, FormsModule],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private _productService = inject(ProductService);
  private _activatedRoute = inject(ActivatedRoute);
  private _cartService = inject(CartService);
  private _id!: string;
  private _cdr = inject(ChangeDetectorRef);
  myProduct!: IProduct;
  staticURL = env.staticURL;
  quantity: number = 1

  ngOnInit(): void {
    const _id = this._activatedRoute.snapshot.paramMap.get('id');
    if (_id) {
      this._productService.getProductById(_id).subscribe({
        next: (res) => {
          this.myProduct = res.data;
          this._cdr.detectChanges();
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  addToCart(productId: string, quantity: number) {
    if(quantity < 1) return
    this._cartService.addToCart(productId, quantity).subscribe({
      next: () => {
        console.log('Product added to cart');
        this._cdr.detectChanges();
      },
      error: (err: any) => console.log(err),
    });
  }
}
