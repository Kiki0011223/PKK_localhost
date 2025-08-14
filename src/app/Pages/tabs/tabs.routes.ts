import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('../home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'anggota',
        loadComponent: () => 
          import('../anggota/anggota.page').then( m => m.AnggotaPage)
      },
      {
        path: 'tabungan',
        loadComponent: () => 
          import('../tabungan/tabungan.page').then( m => m.TabunganPage)
      },
      {
        path: 'rapat-list',
        loadComponent: () => 
          import('../rapat-list/rapat-list.page').then( m => m.RapatListPage)
      },
      {
        path: 'manual-book',
        loadComponent: () => 
          import('../manual-book/manual-book.page').then( m => m.ManualBookPage)
      },
      // {
      //   path: 'history',
      //   loadComponent: () => 
      //     import('../history/history.page').then( m => m.HistoryPage)
      // },
      // {
      //   path: 'profile',
      //   loadComponent: () => 
      //       import('../profile/profile.page').then((m) => m.ProfilePage)
      // },
      // {
      //   path: 'home-2',
      //   loadComponent: () => 
      //     import('../home-2/home-2.page').then( m => m.Home2Page)
      // },
      
    ],
  },
];
