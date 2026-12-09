import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product/product-service';
import { CateogryService } from '../../core/services/category/cateogry-service';
import { TestmonilasServices } from '../../core/services/testmonials/testmonilas-services';
import { Product } from '../products/product/product';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../core/models/product.model';
import { ICategory } from '../../core/models/category.model';
import { ITestmonials } from '../../core/models/testmonials.model';
import { Faq } from '../faq/faq';

@Component({
  imports: [Product, RouterLink, Faq],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private _productService = inject(ProductService);
  private _categoryService = inject(CateogryService);
  private __testmonialsService = inject(TestmonilasServices);
  private _cdr = inject(ChangeDetectorRef);

  newArrivals: IProduct[] = [];
  bestSellers: IProduct[] = [];
  categories: ICategory[] = [];
  testmonials: ITestmonials[] = [];

  ngOnInit(): void {
    this.getNewArrivalAndBestSeller();
    this.getCategories();
    this.getTestmonials();
  }

  getNewArrivalAndBestSeller() {
    this._productService.getAllProducts().subscribe({
      next: (res) => {
        this.newArrivals = res.data.filter((p) => p.isNewArrival).slice(0, 4);
        this.bestSellers = res.data.filter((p) => p.isBestSeller).slice(0, 3);
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  getCategories() {
    this._categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  getTestmonials() {
    this.__testmonialsService.getAcceptedTestmonials().subscribe({
      next: (res) => {
        this.testmonials = res.data.slice(0, 2);
        this._cdr.detectChanges();
      },
    });
  }
}
