import { Routes } from '@angular/router';

// ================= Layout Routes =================

import { Layout } from './layout/layout';
import { Cart as LayoutCart } from './layout/cart/cart';
import { Checkout as LayoutCheckout } from './layout/checkout/checkout';
import { Contact as LayoutContact } from './layout/contact/contact';
import { Faq as LayoutFaq } from './layout/faq/faq';
import { Home as LayoutHome } from './layout/home/home';
import { Login as LayoutLogin } from './layout/login/login';
import { Products as LayoutProducts } from './layout/products/products';
import { ProductDetails } from './layout/products/product-details/product-details';
import { Ptc as LayoutPTC } from './layout/ptc/ptc';
import { Register as LayoutRegister } from './layout/register/register';
import { UserProfile } from './layout/user-profile/user-profile';

// ================= Dashboard Routes =================

import { Dashboard } from './dashboard/dashboard';
import { Home as DashboardHome } from './dashboard/home/home';
import { TestmonilasManagement } from './dashboard/testmonilas-management/testmonilas-management';
import { Contact as DashboardContact } from './dashboard/contact/contact';
import { Products as DashboardProducts } from './dashboard/products/products';
import { Category } from './dashboard/category/category';
import { Subcategory } from './dashboard/subcategory/subcategory';
import { OrdersManagement } from './dashboard/orders-management/orders-management';
import { Users } from './dashboard/users/users';
import { Reports } from './dashboard/reports/reports';
import { Ptc as DashboardPTC } from './dashboard/ptc/ptc';
import { Faq as DashboardFaq } from './dashboard/faq/faq';

// ==================== Not Found Route  ====================
import { NotFound } from './not-found/not-found';
import { adminGuardGuard } from './core/guards/admin-guard-guard';
import { authGuardGuard } from './core/guards/auth-guard-guard';
import { matchGuardGuard } from './core/guards/match-guard-guard';

export const routes: Routes = [
  // ================= Layout Routes =================
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'register', component: LayoutRegister },
      { path: 'login', component: LayoutLogin },
      { path: 'home', component: LayoutHome },
      { path: 'products-list', component: LayoutProducts },
      { path: 'products-list/:id', component: ProductDetails },
      // { path: 'profile', component: UserProfile, canActivate: [authGuardGuard] },
      {
        path: 'profile',
        loadComponent: () =>
          import('./layout/user-profile/user-profile').then((c) => c.UserProfile),
        canMatch: [matchGuardGuard]
      },
      { path: 'cart', component: LayoutCart },
      { path: 'checkout', component: LayoutCheckout },
      { path: 'contact', component: LayoutContact },
      { path: 'faq', component: LayoutFaq },
      { path: 'ptc', component: LayoutPTC },
      { path: 'ptc/:slug', component: LayoutPTC },
    ],
  },
  //   ================= Dashboard Routes =================

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [adminGuardGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: DashboardHome },
      { path: 'orders-management', component: OrdersManagement },
      { path: 'products-management', component: DashboardProducts },
      { path: 'users', component: Users },
      { path: 'category', component: Category },
      { path: 'subcategory', component: Subcategory },
      { path: 'reports', component: Reports },
      { path: 'testmonials', component: TestmonilasManagement },
      { path: 'contact', component: DashboardContact },
      { path: 'ptc', component: DashboardPTC },
      { path: 'faq', component: DashboardFaq },
    ],
  },
  { path: '**', component: NotFound },
];
