import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TestmonilasServices } from '../../core/services/testmonials/testmonilas-services';
import { ITestmonials } from '../../core/models/testmonials.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-testmonilas-management',
  styleUrl: './testmonilas-management.css',
  templateUrl: './testmonilas-management.html',
})
export class TestmonilasManagement implements OnInit {
  private _testmonialService = inject(TestmonilasServices);
  private _cdr = inject(ChangeDetectorRef);
  testimonials: ITestmonials[] = [];

  ngOnInit(): void {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this._testmonialService.getAllTestmonials().subscribe({
      next: (res) => {
        this.testimonials = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  updateStatus(id: string, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const newStatus = selectElement.value;
    this._testmonialService.updateTestmonial(id, newStatus).subscribe({
      next: () => {
        this.loadTestimonials();
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
