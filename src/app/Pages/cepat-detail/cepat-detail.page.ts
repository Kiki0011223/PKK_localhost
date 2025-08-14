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
  IonModal, IonToast, IonRefresher, IonRefresherContent, IonTextarea } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cepat-detail',
  templateUrl: './cepat-detail.page.html',
  styleUrls: ['./cepat-detail.page.scss'],
  standalone: true,
  imports: [IonTextarea, IonRefresherContent, IonRefresher, IonToast, 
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
export class CepatDetailPage {
  catatan: string = '';
  rapat: any;
  showConfirmModal = false;

  toastMessage = '';
  showToast = false;

  constructor(
    private navCtrl: NavController,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.getcatatan();
    this.loadrapat();
  }

  doRefresh(event: any) {
    this.loadrapat();
    setTimeout(() => {
      event.target.complete();
    }, 1000); // selesai refresh dalam 0.5 detik
  }

  loadrapat() {
    const storedDetail = localStorage.getItem('rapat_detail');
    const storedTable = localStorage.getItem('tabel_rapat');
  
    if (storedDetail && storedTable) {
      const detail = JSON.parse(storedDetail);
      const list = JSON.parse(storedTable);
      const updated = list.find((item: any) => item.id === detail.id);
      
      this.rapat = updated || detail;
    }
  }

  editData() {
    localStorage.setItem('rapat_edit', JSON.stringify(this.rapat));
    this.navCtrl.navigateForward('/rapat-form');
  }

  hapusData() {
    this.showConfirmModal = true;
  }

  konfirmasiHapus() {
    const dataLama = JSON.parse(localStorage.getItem('tabel_rapat') || '[]');
    const dataBaru = dataLama.filter((item: any) => item.id !== this.rapat.id);
    localStorage.setItem('tabel_rapat', JSON.stringify(dataBaru));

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

  getcatatan(){
    const rapatData = localStorage.getItem('rapat_detail');
    if (rapatData) {
      const rapat = JSON.parse(rapatData);
      this.catatan = rapat.catatan || '';
    }
  }

  getFormattedTanggal(tanggalStr: string): string {
    const tanggal = new Date(tanggalStr);
    
    const hari = tanggal.toLocaleDateString('id-ID', { weekday: 'long' });
    const tanggalNum = tanggal.getDate();
    const bulan = tanggal.toLocaleDateString('id-ID', { month: 'long' });
    const tahun = tanggal.getFullYear();
  
    return `${hari}, ${tanggalNum} ${bulan} ${tahun}`;
  }

  goAbsen(){
    this.navCtrl.navigateForward('/absen')
  }

  goCatatan(){  
    this.navCtrl.navigateForward('/catatan')
  }

  get totalHadir(): number {
    if (!this.rapat?.absen) return 0;
    return this.rapat.absen.filter((a: any) => a.status_absen === 'hadir').length;
  }
  
  get totalAlfa(): number {
    if (!this.rapat?.absen) return 0;
    return this.rapat.absen.filter((a: any) => a.status_absen === 'alfa').length;
  }
}
