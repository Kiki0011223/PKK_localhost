import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild } from '@angular/core';
import {
  IonContent,IonSearchbar,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonText,
  IonImg,
  IonCard,
  IonCardContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonButton,
  IonModal,
  IonGrid,
  IonRow,
  IonCol,
  IonRefresher,
  IonRefresherContent, IonToast, IonList } from '@ionic/angular/standalone';

@Component({
  selector: 'app-cepat-list',
  templateUrl: './cepat-list.page.html',
  styleUrls: ['./cepat-list.page.scss'],
  standalone: true,
   imports: [IonList, IonToast, 
    IonCol,IonSearchbar,
    IonRow,
    IonGrid,
    IonModal,
    IonButton,
    IonBackButton,
    IonButtons,
    IonIcon,
    IonFabButton,
    IonFab,
    IonCardContent,
    IonCard,
    IonImg,
    IonText,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonRefresher,
    IonRefresherContent,
    CommonModule,
    FormsModule
  ]
})
export class CepatListPage {
  @ViewChild('searchModal', { static: false }) searchModal!: IonModal;
  rapatList: any[] = [];
  showSearchModal = false;
  searchText: string = '';

  constructor(private navCtrl: NavController, private router: Router) {}


  ionViewWillEnter() {
    this.loadrapat();
  }

  openSearchModal() {
    this.searchText = '';
    this.showSearchModal = true;
  }

  filteredRapatList(): any[] {
  if (!this.searchText) return this.rapatList;
  return this.rapatList.filter(a =>
    a.nama_rapat?.toLowerCase().includes(this.searchText.toLowerCase())
  );
}

async selectRapatFromSearch(rapat: any) {
  this.showSearchModal = false;
  await this.searchModal?.dismiss(); // ⬅ Tutup modal opsi juga
  localStorage.setItem('rapat_detail', JSON.stringify(rapat));
  this.navCtrl.navigateForward('/rapat-detail');
}

async goToDetail(rapat: any) {
  await this.searchModal?.dismiss();// ⬅ Tutup modal opsi jika masih terbuka
  localStorage.setItem('rapat_detail', JSON.stringify(rapat));
  this.navCtrl.navigateForward('/cepat-detail');
}


  goToForm() {
    this.navCtrl.navigateForward('/rapat-form');
  }

  loadrapat() {
    const data = localStorage.getItem('tabel_rapat');
    this.rapatList = data ? JSON.parse(data) : [];
  }

  doRefresh(event: any) {
    this.loadrapat();
    setTimeout(() => {
      event.target.complete(); // selesai loading
    }, 1000);
  }

  getFormattedTanggal(tanggalStr: string): string {
    const tanggal = new Date(tanggalStr);
    
    const hari = tanggal.toLocaleDateString('id-ID', { weekday: 'long' });
    const tanggalNum = tanggal.getDate();
    const bulan = tanggal.toLocaleDateString('id-ID', { month: 'long' });
    const tahun = tanggal.getFullYear();
  
    return `${hari}, ${tanggalNum} ${bulan} ${tahun}`;
  }


}
