import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../core/services/order/order-service';
import { TestmonilasServices } from '../../core/services/testmonials/testmonilas-services';
import { ContactService } from '../../core/services/contact/contact-service';
import { IOrder } from '../../core/models/order.model';
import { ITestmonials } from '../../core/models/testmonials.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private _orderService = inject(OrderService);
  private _testmonialService = inject(TestmonilasServices);
  private _contactService = inject(ContactService);
  private _cdr = inject(ChangeDetectorRef);

  pendingOrdersCount: number = 0;
  pendingTestimonialsCount: number = 0;
  unseenMessagesCount: number = 0;

  recentOrders: IOrder[] = [];
  recentTestmonials: ITestmonials[] = [];

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this._orderService.getAllOrders().subscribe({
      next: (res) => {
        const allOrder = res.data;
        this.pendingOrdersCount = allOrder.filter((order) => order.status === 'Pending').length;
        this.recentOrders = allOrder.filter((order) => order.status === 'Pending').slice(0, 5);
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });

    this._testmonialService.getAllTestmonials().subscribe({
      next: (res) => {
        const allTestmonials = res.data;
        this.pendingTestimonialsCount = allTestmonials.filter(
          (test) => test.status === 'Pending',
        ).length;
        this.recentTestmonials = allTestmonials
          .filter((test) => test.status === 'Pending')
          .slice(0, 3);
      },
      error: (err) => console.log(err),
    });

    this._contactService.getAllContact().subscribe({
      next: (res) => {
        const allContacts = res.data;
        this.unseenMessagesCount = allContacts.filter((contact) => !contact.isSeen).length;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
