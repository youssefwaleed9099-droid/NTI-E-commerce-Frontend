import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FaqService } from '../../core/services/faq/faq-service';
import { IFaq } from '../../core/models/faq.model';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq implements OnInit {
  faqs: IFaq[] = [];
  private _faqService = inject(FaqService);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this._faqService.getAllFaq().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this._cdr.detectChanges();
      },
    });
  }
}
