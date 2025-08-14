import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavController } from '@ionic/angular';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonText,
  IonCard,
  IonButton,
  IonItem,
  IonRefresher,
  IonRefresherContent,
  IonModal,
  IonList,
  IonSearchbar,
  IonToast, IonInput, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tabungan-form',
  templateUrl: './tabungan-form.page.html',
  styleUrls: ['./tabungan-form.page.scss'],
  standalone: true,
  imports: [IonIcon, IonInput, 
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonText,
    IonCard,
    IonButton,
    IonItem,
    IonRefresher,
    IonRefresherContent,
    IonModal,
    IonList,
    IonSearchbar,
    IonToast,
  ],
})
export class TabunganFormPage implements OnInit {
  anggotaList: any[] = [];
  selectedAnggota: any = null;
  searchText: string = '';
  showModal = false;
  showToast = false;
  toastMessage = '';
  toastColor: 'success' | 'danger' = 'success';
  isEdit = false;

  form = {
    id: 0,
    id_anggota: '',
    nama: '',
    jenis: '',
    nominal: 0,
    tanggal: '',
    created_at: ''
  };

  constructor(private navCtrl: NavController) {}

  ngOnInit() {
    this.loadAnggota();
  }

  ionViewWillEnter() {
    this.loadAnggota();
  
    const editData = localStorage.getItem('tabungan_edit');
    if (editData) {
      const parsed = JSON.parse(editData);
      this.form = {
        id: parsed.id,
        id_anggota: parsed.id_anggota,
        nama: parsed.nama,
        jenis: parsed.jenis || '',
        nominal: parsed.nominal || 0,
        tanggal: parsed.tanggal || '',
        created_at: parsed.created_at || ''
      };
      this.selectedAnggota = this.anggotaList.find(a => a.id === parsed.id_anggota);
      this.isEdit = true; // <-- Tambahkan ini
      localStorage.removeItem('tabungan_edit');
    }
  }
  

  loadAnggota() {
    const data = localStorage.getItem('tabel_anggota');
    this.anggotaList = data ? JSON.parse(data) : [];
  }

 

  openModal() {
    this.searchText = '';
    this.showModal = true;
  }

  filteredAnggota(): any[] {
    if (!this.searchText) return this.anggotaList;
    const keyword = this.searchText.toLowerCase();
    return this.anggotaList.filter(a => a.nama?.toLowerCase().includes(keyword));
  }

  selectAnggota(anggota: any) {
    this.selectedAnggota = anggota;
    this.form.id_anggota = anggota.id;
    this.form.nama = anggota.nama;
    this.showModal = false;
  }

  simpanData() {
    if (!this.form.id_anggota) {
      this.presentToast('Pilih anggota terlebih dahulu', 'danger');
      return;
    }

    const tabel = JSON.parse(localStorage.getItem('tabel_tabungan') || '[]');

    // if (this.form.id !== 0) {
    //   // Mode Edit
    //   const index = tabel.findIndex((item: any) => item.id === this.form.id);
    //   if (index !== -1) {
    //     const updated = {
    //       ...this.form,
    //       nama: this.selectedAnggota?.nama || this.form.nama
    //     };
    //     tabel[index] = updated;

    //     localStorage.setItem('tabel_tabungan', JSON.stringify(tabel));
    //     const historyData = {
    //       id: Date.now(),
    //       id_anggota: this.form.id_anggota,
    //       nominal: this.form.nominal,
    //       tanggal: new Date().toISOString(),
    //       jenis: 'edit data',
    //       created_at: new Date().toISOString(),
    //     };
    //     const historyList = JSON.parse(localStorage.getItem('history_tabungan') || '[]');
    //     historyList.push(historyData);
    //     localStorage.setItem('history_tabungan', JSON.stringify(historyList));
        
    //     this.presentToast('Data berhasil diperbarui!', 'success');

    //     setTimeout(() => {
    //       this.navCtrl.back();
    //     }, 1000);
    //     return;
    //   }
    // }

    // Mode Tambah
    const alreadyExists = tabel.some((t: any) => t.id_anggota === this.form.id_anggota);
    if (alreadyExists) {
      this.presentToast('Tabungan sudah ada', 'danger');
      return;
    }

    const newId = tabel.length ? Math.max(...tabel.map((t: any) => t.id)) + 1 : 1;
    const now = new Date().toISOString();

    const dataBaru = {
      ...this.form,
      id: newId,
      created_at: now,
      nama: this.selectedAnggota?.nama || ''
    };

    tabel.push(dataBaru);
    localStorage.setItem('tabel_tabungan', JSON.stringify(tabel));
    this.presentToast('Tabungan baru berhasil dibuat!', 'success');

    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }

  doRefresh(event: any) {
    setTimeout(() => {
      this.loadAnggota();
      event.target.complete();
    }, 1000);
  }

  presentToast(message: string, color: 'success' | 'danger') {
    this.toastMessage = message;
    this.toastColor = color;
    this.showToast = true;
  }
}
