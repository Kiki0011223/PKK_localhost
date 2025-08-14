import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadChildren: () => import('./Pages/tabs/tabs.routes').then( m => m.routes)
  },
  {
    path: 'welcome',
    loadComponent: () => import('./Pages/welcome/welcome.page').then( m => m.WelcomePage)
  },
  {
    path: 'anggota-detail',
    loadComponent: () => import('./Pages/anggota-detail/anggota-detail.page').then( m => m.AnggotaDetailPage)
  },
  {
    path: 'anggota-form',
    loadComponent: () => import('./Pages/anggota-form/anggota-form.page').then( m => m.AnggotaFormPage)
  },
  {
    path: 'tabungan-detail',
    loadComponent: () => import('./Pages/tabungan-detail/tabungan-detail.page').then( m => m.TabunganDetailPage)
  },
  {
    path: 'tabungan-form',
    loadComponent: () => import('./Pages/tabungan-form/tabungan-form.page').then( m => m.TabunganFormPage)
  },
  {
    path: 'tambah-uang',
    loadComponent: () => import('./Pages/tambah-uang/tambah-uang.page').then( m => m.TambahUangPage)
  },
  {
    path: 'tarik-uang',
    loadComponent: () => import('./Pages/tarik-uang/tarik-uang.page').then( m => m.TarikUangPage)
  },
  {
    path: 'rapat-list',
    loadComponent: () => import('./Pages/rapat-list/rapat-list.page').then( m => m.RapatListPage)
  },
  {
    path: 'rapat-form',
    loadComponent: () => import('./Pages/rapat-form/rapat-form.page').then( m => m.RapatFormPage)
  },
  {
    path: 'rapat-detail',
    loadComponent: () => import('./Pages/rapat-detail/rapat-detail.page').then( m => m.RapatDetailPage)
  },
  {
    path: 'absen',
    loadComponent: () => import('./Pages/absen/absen.page').then( m => m.AbsenPage)
  },
  {
    path: 'catatan',
    loadComponent: () => import('./Pages/catatan/catatan.page').then( m => m.CatatanPage)
  },
  {
    path: 'tabungan-edit',
    loadComponent: () => import('./Pages/tabungan-edit/tabungan-edit.page').then( m => m.TabunganEditPage)
  },
  {
    path: 'rapat-edit',
    loadComponent: () => import('./Pages/rapat-edit/rapat-edit.page').then( m => m.RapatEditPage)
  },
  // {
  //   path: 'cepat-absencatat',
  //   loadComponent: () => import('./Pages/cepat-absencatat/cepat-absencatat.page').then( m => m.CepatAbsencatatPage)
  // },
  {
    path: 'cepat-list',
    loadComponent: () => import('./Pages/cepat-list/cepat-list.page').then( m => m.CepatListPage)
  },
  {
    path: 'cepat-detail',
    loadComponent: () => import('./Pages/cepat-detail/cepat-detail.page').then( m => m.CepatDetailPage)
  },
  {
    path: 'import',
    loadComponent: () => import('./Pages/import/import.page').then( m => m.ImportPage)
  },
  // {
  //   path: 'rapat-detail/:id',
  //   loadChildren: () => import('./Pages/rapat-detail/rapat-detail.page').then(m => m.RapatDetailPage)
  // }
  // {
  //   path: 'manual-book',
  //   loadComponent: () => import('./Pages/manual-book/manual-book.page').then( m => m.ManualBookPage)
  // },
  // {
  //   path: 'home',
  //   loadComponent: () => import('./Pages/home/home.page').then((m) => m.HomePage),
  // },
 
  // {
  //   path: 'anggota',
  //   loadComponent: () => import('./Pages/anggota/anggota.page').then( m => m.AnggotaPage)
  // },
  // {
  //   path: 'rapat',
  //   loadComponent: () => import('./Pages/rapat/rapat.page').then( m => m.RapatPage)
  // },
  // {
  //   path: 'tabungan',
  //   loadComponent: () => import('./Pages/tabungan/tabungan.page').then( m => m.TabunganPage)
  // },
];
