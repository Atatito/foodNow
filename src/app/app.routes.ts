import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
      { path: 'search', loadComponent: () => import('./pages/search/search.page').then((m) => m.SearchPage) },
      { path: 'cart', loadComponent: () => import('./pages/cart/cart.page').then((m) => m.CartPage) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then((m) => m.ProfilePage) },
      { path: 'restaurant', loadComponent: () => import('./pages/restaurant/restaurant.page').then((m) => m.RestaurantPage) },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];
