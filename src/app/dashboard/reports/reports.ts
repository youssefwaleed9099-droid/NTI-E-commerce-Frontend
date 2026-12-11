import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ReportService } from '../../core/services/report/report-service';
import { IReport } from '../../core/models/report.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, CurrencyPipe],
  selector: 'app-reports',
  styleUrl: './reports.css',
  templateUrl: './reports.html',
})
export class Reports implements OnInit {
  private _reportService = inject(ReportService);
  private _cdr = inject(ChangeDetectorRef);
  reports: IReport | null = null;

  dateForm: FormGroup = new FormGroup({
    startDate: new FormControl(''),
    endDate: new FormControl(''),
  });

  ngOnInit(): void {}

  generateReports() {
    const { startDate, endDate } = this.dateForm.value;

    if (!startDate || !endDate) {
      alert('Please select start and end date');
      return;
    }

    this._reportService.getSalesReport(startDate, endDate).subscribe({
      next: (res) => {
        this.reports = res.data[0];
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
