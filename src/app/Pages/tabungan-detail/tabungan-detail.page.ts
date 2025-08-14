import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons,NavController, IonBackButton, IonButton, IonIcon, IonText, IonCard, IonRefresher, IonRefresherContent, IonToast, IonModal } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tabungan-detail',
  templateUrl: './tabungan-detail.page.html',
  styleUrls: ['./tabungan-detail.page.scss'],
  standalone: true,
  imports: [IonModal, IonToast, IonRefresherContent, IonRefresher, IonCard, IonText, IonIcon, IonButton, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class TabunganDetailPage {
  history: any[] = [];

  tabungan: any;
  showConfirmModal = false;

  toastMessage = '';
  showToast = false;

  constructor(
    private navCtrl: NavController,
   
  ) {}

  ionViewWillEnter() {
    
    this.loadtabungan();
 
  }

  doRefresh(event: any) {
    this.loadtabungan();
    setTimeout(() => {
      event.target.complete();
    }, 1000); // selesai refresh dalam 0.5 detik
  }

  loadtabungan() {
    const storedDetail = localStorage.getItem('tabungan_detail');
    const storedTable = localStorage.getItem('tabel_tabungan');
    const storedHistory = localStorage.getItem('history_tabungan');
    const storedAnggota = localStorage.getItem('tabel_anggota');
  
    if (storedDetail) {
      const detail = JSON.parse(storedDetail);
  
      // Cari data terbaru dari tabel_tabungan berdasarkan id_anggota
      if (storedTable) {
        const tabel = JSON.parse(storedTable);
        const updatedData = tabel.find((t: any) => t.id_anggota === detail.id_anggota);
  
        // Jika ditemukan data terbaru, gunakan itu
        if (updatedData) {
          this.tabungan = updatedData;
          localStorage.setItem('tabungan_detail', JSON.stringify(updatedData));
        } else {
          this.tabungan = detail;
        }
      } else {
        this.tabungan = detail;
      }
  
      // Sinkronkan nama jika perlu
      if ((!this.tabungan.nama || this.tabungan.nama === 'Tidak Diketahui') && storedAnggota) {
        const anggotaList = JSON.parse(storedAnggota);
        const match = anggotaList.find((a: any) => a.id === this.tabungan.id_anggota);
        if (match) {
          this.tabungan.nama = match.nama;
        }
      }
  
      // Ambil history terbaru
      if (storedHistory) {
        const allHistory = JSON.parse(storedHistory);
        this.history = allHistory
          .filter((item: any) => item.id_anggota === this.tabungan.id_anggota)
          .sort((a: any, b: any) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime())
          .slice(0, 5);
      } else {
        this.history = [];
      }
    }
  }
  
  

  editData() {
    localStorage.setItem('tabungan_edit', JSON.stringify(this.tabungan));
    this.navCtrl.navigateForward('/tabungan-edit');
  }

  tambah(){
    this.navCtrl.navigateForward('/tambah-uang')
  }
  tarik(){
    this.navCtrl.navigateForward('/tarik-uang')
  }
  hapusData() {
    this.showConfirmModal = true;
  }

  konfirmasiHapus() {
    const dataLama = JSON.parse(localStorage.getItem('tabel_tabungan') || '[]');
    const dataBaru = dataLama.filter((item: any) => item.id !== this.tabungan.id);
    localStorage.setItem('tabel_tabungan', JSON.stringify(dataBaru));

    this.showIonToast('Data berhasil dihapus');
    this.showConfirmModal = false;

    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }

  loadhistory() {
  
  }
  

  showIonToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;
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
