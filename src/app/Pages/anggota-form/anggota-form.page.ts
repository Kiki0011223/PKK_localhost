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
  NavController, IonToast } from '@ionic/angular/standalone';

@Component({
  selector: 'app-anggota-form',
  templateUrl: './anggota-form.page.html',
  styleUrls: ['./anggota-form.page.scss'],
  standalone: true,
  imports: [IonToast, 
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
export class AnggotaFormPage {

  

  form = {
    id: 0,
    nama: '',
    alamat: '',
    created_at: '',
  };
  
  isEdit = false;

  toastMessage = '';
  showToast = false;

  constructor(private navCtrl: NavController) {}

  ionViewWillEnter() {
    const editData = localStorage.getItem('anggota_edit');
    if (editData) {
      const parsed = JSON.parse(editData);
      this.form = { ...parsed };
      this.isEdit = true;
      localStorage.removeItem('anggota_edit');
    } else {
      this.isEdit = false;
    }
  }
  

  simpanData() {
    if (!this.form.nama) {
      this.showIonToast('Nama wajib diisi');
      return;
    }

    let dataLama = JSON.parse(localStorage.getItem('tabel_anggota') || '[]');

    if (this.form.id) {
      dataLama = dataLama.map((item: any) =>
        item.id === this.form.id ? this.form : item
      );
      this.showIonToast('Data berhasil diperbarui');
    } else {
      const newId = this.generateId(dataLama);
      const dataBaru = {
        id: newId,
        nama: this.form.nama,
        alamat: this.form.alamat,
        created_at: new Date().toISOString()
      };
      dataLama.push(dataBaru);
      this.showIonToast('Data berhasil disimpan');
    }

    localStorage.setItem('tabel_anggota', JSON.stringify(dataLama));
    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }

  generateId(data: any[]): number {
    if (data.length === 0) return 1;
    const maxId = Math.max(...data.map((item) => item.id || 0));
    return maxId + 1;
  }

  showIonToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;
  }
}
