import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonText,
  IonImg,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonButton,
  IonCard,
  NavController,
  IonModal, IonToast, IonRefresher, IonRefresherContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-anggota-detail',
  templateUrl: './anggota-detail.page.html',
  styleUrls: ['./anggota-detail.page.scss'],
  standalone: true,
  imports: [IonRefresherContent, IonRefresher, IonToast, 
    IonModal,
    IonCard,
    IonButton,
    IonBackButton,
    IonButtons,
    IonIcon,
    IonImg,
    IonText,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ]
})
export class AnggotaDetailPage {
  anggota: any;
  showConfirmModal = false;

  toastMessage = '';
  showToast = false;

  constructor(
    private navCtrl: NavController,
    private router: Router
  ) {}

  ionViewWillEnter() {
    
    this.loadAnggota();
  }

  doRefresh(event: any) {
    this.loadAnggota();
    setTimeout(() => {
      event.target.complete();
    }, 1000); // selesai refresh dalam 0.5 detik
  }

  loadAnggota() {
    const storedDetail = localStorage.getItem('anggota_detail');
    const storedTable = localStorage.getItem('tabel_anggota');
  
    if (storedDetail && storedTable) {
      const detail = JSON.parse(storedDetail);
      const list = JSON.parse(storedTable);
      const updated = list.find((item: any) => item.id === detail.id);
      
      this.anggota = updated || detail;
    }
  }

  editData() {
    localStorage.setItem('anggota_edit', JSON.stringify(this.anggota));
    this.navCtrl.navigateForward('/anggota-form');
  }

  hapusData() {
    this.showConfirmModal = true;
  }

  konfirmasiHapus() {
    const dataLama = JSON.parse(localStorage.getItem('tabel_anggota') || '[]');
    const dataBaru = dataLama.filter((item: any) => item.id !== this.anggota.id);
    localStorage.setItem('tabel_anggota', JSON.stringify(dataBaru));

    this.showIonToast('Data berhasil dihapus');
    this.showConfirmModal = false;

    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }

  showIonToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;
  }
}
