import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { SubcategoryService } from '../../core/services/subcategory/subcategory-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ISubcategory } from '../../core/models/subcateogy.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-subcategory',
  styleUrl: './subcategory.css',
  templateUrl: './subcategory.html',
})
export class Subcategory implements OnInit {
  private _subcategoryService = inject(SubcategoryService);
  private _cdr = inject(ChangeDetectorRef);
  editSubcategoryById: string | null = null;
  subcategory: ISubcategory[] = [];

  subcategoryForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    slug: new FormControl(''),
    category: new FormControl(''),
    isActive: new FormControl(true),
  });

  ngOnInit(): void {
    this.loadSubcategories();
  }

  loadSubcategories() {
    this._subcategoryService.getAllSubcategories().subscribe({
      next: (res) => {
        ((this.subcategory = res.data), this._cdr.detectChanges());
      },
      error: (err) => console.log(err),
    });
  }

  onSubmit() {
    if (this.subcategoryForm.invalid) return;

    if (this.editSubcategoryById) {
      this._subcategoryService
        .updateSubcategory(this.editSubcategoryById, this.subcategoryForm.value)
        .subscribe({
          next: () => {
            console.log('Subcategory updated');
            this.loadSubcategories();
            this.cancelEdit();
            this._cdr.detectChanges();
          },
          error: (err) => console.log(err),
        });
    } else {
      this._subcategoryService.addSubcategory(this.subcategoryForm.value).subscribe({
        next: () => {
          this.loadSubcategories();
          this.cancelEdit();
          this._cdr.detectChanges();
        },
      });
    }
  }

  editSubcategory(subcategory: ISubcategory) {
    this.editSubcategoryById = subcategory._id;
    this.subcategoryForm.patchValue({
      name: subcategory.name,
      slug: subcategory.slug,
      category: subcategory.category.name,
      isActive: subcategory.isActive,
      isDeleted: subcategory.isDeleted,
    });
  }

  cancelEdit() {
    this.loadSubcategories();
    this.subcategoryForm.reset();
  }

  deleteSubcategory(id: string) {
    this._subcategoryService.deleteSubcategory(id).subscribe({
      next: () => {
        console.log('Subcategory Deleted');
        this.loadSubcategories()
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
