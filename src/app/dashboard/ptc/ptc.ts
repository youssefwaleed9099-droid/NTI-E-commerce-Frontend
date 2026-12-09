import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IPtc } from '../../core/models/ptc.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PtcService } from '../../core/services/ptc/ptc-service';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, TitleCasePipe],
  selector: 'app-ptc',
  styleUrl: './ptc.css',
  templateUrl: './ptc.html',
})
export class Ptc implements OnInit {
  ptc: IPtc[] = [];
  ptcForm: FormGroup = new FormGroup({
    slug: new FormControl(''),
    content: new FormControl(''),
  });
  private _cdr = inject(ChangeDetectorRef);
  private _ptcService = inject(PtcService);
  editPtcById: string | null = null;

  ngOnInit(): void {
    this.loadPtc();
  }

  loadPtc() {
    this._ptcService.getAllPtc().subscribe({
      next: (res) => {
        console.log(res.message)
        this.ptc = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  onSubmit() {
    if (this.ptcForm.invalid) return;

    if (this.editPtcById) {
      this._ptcService.updatePtc(this.editPtcById, this.ptcForm.value).subscribe({
        next: () => {
          this.loadPtc();
          this.cancelEdit();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    } else {
      this._ptcService.addPtc(this.ptcForm.value).subscribe({
        next: () => {
          this.loadPtc();
          this._cdr.detectChanges();
        },
        error: (err) => console.log(err),
      });
    }
  }

  editPtc(ptc: IPtc) {
    this.editPtcById = ptc._id;
    this.ptcForm.patchValue({
      slug: ptc.slug,
      content: ptc.content,
    });
  }

  cancelEdit() {
    this.loadPtc();
    this.ptcForm.reset();
  }
}
