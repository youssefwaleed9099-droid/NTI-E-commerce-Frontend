import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Product } from './product/product';
import { ProductService } from '../../core/services/product/product-service';
import { IProduct, IProductPayload } from '../../core/models/product.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [Product, ReactiveFormsModule],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  productsList: IProduct[] = [];

  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  products!: IProduct[];
  isAdding: boolean = false;
  editingProductId: string | null = null;

  ProductForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    price: new FormControl(''),
    stockQty: new FormControl(''),
    img: new FormControl(''),
    subcategory: new FormControl(''),
    isAvailable: new FormControl(''),
    season: new FormControl(''),
    isNewArrival: new FormControl(''),
    isBestSeller: new FormControl(''),
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this._productService.getAllProducts(true).subscribe({
      next: (res) => {
        this.products = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  onSubmit() {
    if (this.ProductForm.invalid) return;

    const formData = new FormData();
    formData.append('name', this.ProductForm.value.name);
    formData.append('desc', this.ProductForm.value.desc);
    formData.append('price', this.ProductForm.value.price);
    formData.append('stockQty', this.ProductForm.value.stockQty);
    formData.append('season', this.ProductForm.value.season);
    formData.append('subcategory', this.ProductForm.value.subcategory);
    formData.append('isNewArrival', this.ProductForm.value.isNewArrival);
    formData.append('isBestSeller', this.ProductForm.value.isBestSeller);

    const fileInput = document.getElementById('productImg') as HTMLInputElement;
    if (fileInput && fileInput.files?.length) {
      formData.append('img', fileInput.files[0]);
    }

    if (this.editingProductId) {
      this._productService.updateProduct(this.editingProductId, formData).subscribe({
        next: (res) => {
          this.loadProducts();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    } else {
      this._productService.addProduct(formData).subscribe({
        next: () => {
          (this.loadProducts(), this.ProductForm.reset());
        },
        error: (err) => console.log(err),
      });
    }
  }

  editProduct(product: IProduct) {
    this.editingProductId = product._id;
    this.ProductForm.patchValue({
      name: product.name,
      desc: product.desc,
      price: product.price,
      stockQty: product.stockQty,
      img: product.img,
      subcategory: product.subcategory.name,
      isAvailable: product.isAvailable,
      season: product.season,
      isNewArrival: product.isNewArrival,
      isBestSeller: product.isBestSeller,
    });
  }

  cancelEdit() {
    this.editingProductId = null;
    this.ProductForm.reset();
  }

  deleteProduct(id: string) {
    this._productService.deleteProduct(id).subscribe({
      next: () => {
        console.log('Product deleted');
        this.loadProducts();
      },
      error: (err) => console.log(err),
    });
  }
}
