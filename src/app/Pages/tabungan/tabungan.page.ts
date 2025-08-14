import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ViewChild } from '@angular/core';
import { File } from '@awesome-cordova-plugins/file/ngx';
import { FileOpener } from '@awesome-cordova-plugins/file-opener/ngx';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';


import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonSearchbar,
  IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonModal, IonGrid, IonText, IonRow, IonCol, IonCard, IonImg, IonFab, IonFabButton, IonRefresher, IonRefresherContent, IonList, IonItem } from '@ionic/angular/standalone';

declare var cordova: any;

@Component({
  selector: 'app-tabungan',
  templateUrl: './tabungan.page.html',
  styleUrls: ['./tabungan.page.scss'],
  providers: [File, FileOpener, AndroidPermissions],
  standalone: true,
  imports: [IonItem, IonList, IonRefresherContent,IonSearchbar,
     IonRefresher, IonFabButton, IonFab, IonImg, IonCard, IonCol, IonRow, IonText, IonGrid, IonModal, IonIcon, IonButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class TabunganPage  {

  @ViewChild('opsiModal', { static: false }) opsiModal!: IonModal;

  @ViewChild('searchModal', { static: false }) searchModal!: IonModal;

  tabunganList: any[] = [];
  showSearchModal = false;
  searchText: string = '';

  constructor
   (private file: File,
    private fileOpener: FileOpener,private androidPermissions: AndroidPermissions,
    private navCtrl: NavController) {}


    async ionViewWillEnter() {
      this.loadTabungan();
      await this.checkPermissions(); // 🆕 cek permission
    }

    

  async checkPermissions() {
    const permission = this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE;
    const result = await this.androidPermissions.checkPermission(permission);
    if (!result.hasPermission) {
      await this.androidPermissions.requestPermission(permission);
    }
  }

  openSearchModal() {
    this.searchText = '';
    this.showSearchModal = true;
  }

  filteredTabunganList(): any[] {
  if (!this.searchText) return this.tabunganList;
  return this.tabunganList.filter(a =>
    a.nama?.toLowerCase().includes(this.searchText.toLowerCase())
  );
}

async selectTabunganFromSearch(tabungan: any) {
  this.showSearchModal = false;
  await this.searchModal?.dismiss();
  await this.opsiModal?.dismiss(); // ⬅ Tutup modal opsi juga
  localStorage.setItem('tabungan_detail', JSON.stringify(tabungan));
  this.navCtrl.navigateForward('/tabungan-detail');
}

async goToDetail(tabungan: any) {
  await this.searchModal?.dismiss();
  await this.opsiModal?.dismiss(); // ⬅ Tutup modal opsi jika masih terbuka
  const anggotaData = localStorage.getItem('tabel_anggota');
    const anggotaList = anggotaData ? JSON.parse(anggotaData) : [];
  
    const anggota = anggotaList.find((a: any) => a.id === tabungan.id_anggota);
    const updatedTabungan = {
      ...tabungan,
      nama: anggota ? anggota.nama : 'Tidak Diketahui'
    };
  
    localStorage.setItem('tabungan_detail', JSON.stringify(updatedTabungan));
    this.navCtrl.navigateForward('/tabungan-detail');
}

closeAllModals() {
  this.showSearchModal = false;
  this.searchModal?.dismiss();
  this.opsiModal?.dismiss();
}

  goToForm() {
    this.navCtrl.navigateForward('/tabungan-form');
  }


  
  loadTabungan() {
    const tabunganData = localStorage.getItem('tabel_tabungan');
    const anggotaData = localStorage.getItem('tabel_anggota');
  
    const tabunganList = tabunganData ? JSON.parse(tabunganData) : [];
    const anggotaList = anggotaData ? JSON.parse(anggotaData) : [];
  
    // Sinkronisasi nama anggota berdasarkan id_anggota
    this.tabunganList = tabunganList.map((tabungan: any) => {
      const anggota = anggotaList.find((a: any) => a.id === tabungan.id_anggota);
      return {
        ...tabungan,
        nama: anggota ? anggota.nama : 'Tidak Diketahui'
      };
    });
  }
  
  doRefresh(event: any) {
    this.loadTabungan();
    setTimeout(() => {
      event.target.complete(); // selesai loading
    }, 1000);
  }

  exportToPdf() {
    const dataAnggota = JSON.parse(localStorage.getItem('tabel_tabungan') || '[]');

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('LAPORAN DATA TABUNGAN', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });

    const headers = [['No', 'Nama Anggota', 'Total Tabungan']];
    const rows = dataAnggota.map((item: any, index: number) => [
      index + 1,
      item.nama,
      item.nominal
    ]);

    autoTable(doc, {
      startY: 30,
      head: headers,
      body: rows,
      styles: { halign: 'center' },
      headStyles: { fillColor: [45, 45, 45] },
    });

    const pdfOutput = doc.output('blob');
    const fileName = `laporan-tabungan-${new Date().getTime()}.pdf`;
    const downloadPath = this.file.externalRootDirectory + 'Download/';

    this.file.writeFile(downloadPath, fileName, pdfOutput, { replace: true })
      .then(() => {
        console.log('PDF disimpan di:', downloadPath + fileName);

        // Trigger media scanner agar muncul di file manager
        try {
          cordova.plugins.MediaScannerPlugin.scanFile(downloadPath + fileName);
        } catch (err) {
          console.warn('MediaScanner gagal:', err);
        }

        // Buka file PDF langsung
        this.fileOpener.open(downloadPath + fileName, 'application/pdf')
          .then(() => console.log('File dibuka'))
          .catch(err => {
            console.error('Gagal membuka file:', err);
            alert('File berhasil disimpan, tetapi tidak dapat dibuka. Coba buka secara manual.');
          });

        
      })
      .catch(err => {
        console.error('Gagal menyimpan PDF:', err);
        alert('Terjadi kesalahan saat menyimpan file PDF.');
      });
  }
  
  
  
}

