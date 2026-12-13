import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IOrder } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order/order-service';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  imports: [DatePipe, CommonModule, FormsModule],
  selector: 'app-orders-management',
  styleUrl: './orders-management.css',
  templateUrl: './orders-management.html',
})
export class OrdersManagement implements OnInit {
  private _OrderService = inject(OrderService);
  private _cdr = inject(ChangeDetectorRef);

  allOrders: IOrder[] = [];
  filteredOrders: IOrder[] = [];
  selectedStatus: string = 'All';

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this._OrderService.getAllOrders().subscribe({
      next: (res) => {
        this.allOrders = res.data;
        this.applyFilter();
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  updateStatus(orderId: string, event: Event) {
    const selectedElement = event.target as HTMLSelectElement;
    const newStatus = selectedElement.value;
    this._OrderService.updateOrder(orderId, newStatus).subscribe({
      next: () => {
        this.loadOrders();
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  applyFilter() {
    if (this.selectedStatus === 'All') {
      this.filteredOrders = this.allOrders;
    } else {
      this.filteredOrders = this.allOrders.filter((order) => order.status === this.selectedStatus);
    }
  }
}
