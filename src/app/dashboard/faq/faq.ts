import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FaqService } from '../../core/services/faq/faq-service';
import { IFaq } from '../../core/models/faq.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq implements OnInit {
  faqs: IFaq[] = [];
  private _faqService = inject(FaqService);
  private _cdr = inject(ChangeDetectorRef);
  editFaqById: string | null = null;
  faqForm: FormGroup = new FormGroup({
    question: new FormControl(''),
    answer: new FormControl(''),
  });

  ngOnInit(): void {
    this.loadFaqs();
  }

  loadFaqs() {
    this._faqService.getAllFaq().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this._cdr.detectChanges();
      },
    });
  }

  onSubmit() {
    if (this.faqForm.invalid) return;
    if (this.editFaqById) {
      this._faqService.updateFaq(this.editFaqById, this.faqForm.value).subscribe({
        next: () => {
          this.loadFaqs();
          this.cancelFaqEdit();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    } else {
      this._faqService.addFaq(this.faqForm.value).subscribe({
        next: () => {
          this.loadFaqs();
          this.faqForm.reset();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    }
  }

  editFaq(faq: IFaq) {
    this.editFaqById = faq._id;
    this.faqForm.patchValue({
      question: faq.question,
      answer: faq.answer,
    });
  }

  cancelFaqEdit() {
    this.editFaqById = null;
    this.faqForm.reset();
  }

  deleteFaq(id: string) {
    this._faqService.deleteFaq(id).subscribe({
      next: () => {
        console.log('Faq deleted');
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
