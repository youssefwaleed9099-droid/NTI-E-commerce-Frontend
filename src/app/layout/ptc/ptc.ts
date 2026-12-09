import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PtcService } from '../../core/services/ptc/ptc-service';
import { IPtc } from '../../core/models/ptc.model';
import { TitleCasePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [TitleCasePipe],
  selector: 'app-ptc',
  styleUrl: './ptc.css',
  templateUrl: './ptc.html',
})
export class Ptc implements OnInit {
  private _ptcService = inject(PtcService);
  private _cdr = inject(ChangeDetectorRef);
  private _router = inject(ActivatedRoute);
  ptc: IPtc | null = null;

  ngOnInit(): void {
    this._router.params.subscribe((params) => {
      const slug = params['slug'];
      if (slug) {
        this._ptcService.getPtcBySlug(slug).subscribe({
          next: (res) => {
            ((this.ptc = res.data), this._cdr.detectChanges());
          },
          error: (err) => {
            (console.log(err), (this.ptc = null));
          },
        });
      }
    });
  }
}
