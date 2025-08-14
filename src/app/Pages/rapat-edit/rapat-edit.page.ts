import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonTextarea,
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
  NavController, IonSelect,
  IonSelectOption,
  IonToast,
  IonModal,
  IonDatetime, IonItem, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-rapat-edit',
  templateUrl: './rapat-edit.page.html',
  styleUrls: ['./rapat-edit.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, 
    IonDatetime,
    IonModal,  IonTextarea,
    IonToast,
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
    FormsModule, IonSelect,
    IonSelectOption,
  ]
})
export class RapatEditPage {
  @ViewChild('dateModal') dateModal?: IonModal;

  selectedDateText: string = '';
  selectedDateValue: string = '';

  form = {
    id: 0,
    nama_rapat: '',
    tanggal_rapat: '',
    created_at: '',
    catatan: '',
    absen: [] as {
      id_anggota: number;
      nama: string;
      status_absen: string;
     
    }[]
  };
  

  toastMessage = '';
  showToast = false;

  constructor(private navCtrl: NavController) {}

  ionViewWillEnter() {
    const editData = localStorage.getItem('rapat_edit');
    if (editData) {
      const parsed = JSON.parse(editData);
      this.form = JSON.parse(JSON.stringify(parsed));

      console.log(Object.isFrozen(this.form)); // Jika true, form tidak bisa diedit

      console.log('CATATAN:', this.form.catatan); // Tambahkan ini
  
      if (this.form.tanggal_rapat) {
        const date = new Date(this.form.tanggal_rapat);
        this.selectedDateValue = this.form.tanggal_rapat;
        this.selectedDateText = date.toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        });
      }
  
      localStorage.removeItem('rapat_edit');
    }
  }
  
  updateStatus(index: number, value: string) {
    this.form.absen[index].status_absen = value;
  }
  simpanData() {
    this.form.tanggal_rapat = this.selectedDateValue;
  
    if (!this.form.nama_rapat || !this.form.tanggal_rapat) {
      this.showIonToast('Nama rapat dan tanggal rapat wajib diisi');
      return;
    }
  
    let dataLama = JSON.parse(localStorage.getItem('tabel_rapat') || '[]');
  
    if (this.form.id) {
      // Update existing data
      dataLama = dataLama.map((item: any) =>
        item.id === this.form.id ? this.form : item
      );
      this.showIonToast('Data berhasil diperbarui');
    } else {
      // Tambahkan data baru (tidak kamu gunakan dalam mode edit)
      const newId = this.generateId(dataLama);
  
      const tabelAnggota = JSON.parse(localStorage.getItem('tabel_anggota') || '[]');
  
      const absensi = tabelAnggota.map((anggota: any) => ({
        id_anggota: anggota.id,
        nama: anggota.nama,
        status_absen: 'alfa',
        catatan: ''
      }));
  
      const dataBaru = {
        id: newId,
        nama_rapat: this.form.nama_rapat,
        tanggal_rapat: this.form.tanggal_rapat,
        created_at: new Date().toISOString(),
        catatan: '',
        absen: absensi
      };
  
      dataLama.push(dataBaru);
      this.showIonToast('Data berhasil disimpan');
    }
  
    // Simpan ke tabel_rapat
    localStorage.setItem('tabel_rapat', JSON.stringify(dataLama));
  
    // Juga update rapat_detail agar halaman detail menampilkan data terbaru
    localStorage.setItem('rapat_detail', JSON.stringify(this.form));
  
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

  confirmDate(event: any) {
    const value = event.detail.value;
    const date = new Date(value);
    this.selectedDateValue = value;
    this.selectedDateText = date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    // Set tanggal ke form
    this.form.tanggal_rapat = value;

    this.dateModal?.dismiss();
  }

  cancelDate() {
    this.dateModal?.dismiss();
  }

  openDatePicker() {
    this.dateModal?.present();
  }
}
