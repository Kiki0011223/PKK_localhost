import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonText,
  IonCard,
  IonInput,
  ToastController,
  NavController, IonToast, IonTextarea, IonFooter } from '@ionic/angular/standalone';

@Component({
  selector: 'app-catatan',
  templateUrl: './catatan.page.html',
  styleUrls: ['./catatan.page.scss'],
  standalone: true,
 imports: [IonFooter, IonTextarea, IonToast, 
    IonCard,
    IonText,
    IonIcon,
    IonInput,
    IonButton,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ]
})
export class CatatanPage{


  catatan: string = '';
  showToast = false;
  toastMessage = '';

  constructor(private navCtrl: NavController) {

  }

  ionViewWillEnter() {
    const rapatData = localStorage.getItem('rapat_detail');
    if (rapatData) {
      const rapat = JSON.parse(rapatData);
      this.catatan = rapat.catatan || '';
    }
  }

  simpanData() {
    if (!this.catatan.trim()) {
      this.showIonToast('Catatan tidak boleh kosong');
      return;
    }

    const rapatData = localStorage.getItem('rapat_detail');
    if (!rapatData) {
      this.showIonToast('Data rapat tidak ditemukan');
      return;
    }

    const rapat = JSON.parse(rapatData);
    const allRapat = JSON.parse(localStorage.getItem('tabel_rapat') || '[]');

    // Update catatan pada rapat_detail
    rapat.catatan = this.catatan;
    localStorage.setItem('rapat_detail', JSON.stringify(rapat));

    // Update juga pada tabel_rapat
    const updatedRapat = allRapat.map((item: any) => {
      if (item.id === rapat.id) {
        return { ...item, catatan: this.catatan };
      }
      return item;
    });

    localStorage.setItem('tabel_rapat', JSON.stringify(updatedRapat));
    this.showIonToast('Catatan berhasil disimpan');

    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }

  showIonToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;
  }

}
