import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';


import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ViewChild } from '@angular/core';
import { File } from '@awesome-cordova-plugins/file/ngx';
import { FileOpener } from '@awesome-cordova-plugins/file-opener/ngx';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';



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
  IonCard,
  IonCardContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonSearchbar,
  IonButton,
  IonModal,
  IonGrid,
  IonRow,
  IonCol,
  IonRefresher,
  IonRefresherContent, IonList } from '@ionic/angular/standalone';

declare var cordova: any;

@Component({
  selector: 'app-anggota',
  templateUrl: './anggota.page.html',
  styleUrls: ['./anggota.page.scss'],
  providers: [File, FileOpener, AndroidPermissions],

  standalone: true,
  imports: [IonList, 
    IonCol,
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
    FormsModule, IonSearchbar
  ]
})
export class AnggotaPage {

  @ViewChild('opsiModal', { static: false }) opsiModal!: IonModal;

  @ViewChild('searchModal', { static: false }) searchModal!: IonModal;

  anggotaList: any[] = [];
  showSearchModal = false;
  searchText: string = '';

  constructor(
    private navCtrl: NavController,
    private file: File,
    private fileOpener: FileOpener,
    private androidPermissions: AndroidPermissions
  ) {}
  


  async ionViewWillEnter() {
    this.loadAnggota();
    await this.checkPermissions(); // Cek izin penyimpanan
  }
  

  async checkPermissions() {
    const permission = this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE;
    const result = await this.androidPermissions.checkPermission(permission);
    if (!result.hasPermission) {
      await this.androidPermissions.requestPermission(permission);
    }
  }
  
  closeAllModals() {
    this.showSearchModal = false;
    this.searchModal?.dismiss();
    this.opsiModal?.dismiss();
  }

  openSearchModal() {
    this.searchText = '';
    this.showSearchModal = true;
  }

  filteredAnggotaList(): any[] {
  if (!this.searchText) return this.anggotaList;
  return this.anggotaList.filter(a =>
    a.nama?.toLowerCase().includes(this.searchText.toLowerCase())
  );
}

async selectAnggotaFromSearch(anggota: any) {
  this.showSearchModal = false;
  await this.searchModal?.dismiss();
  await this.opsiModal?.dismiss(); // ⬅ Tutup modal opsi juga
  localStorage.setItem('anggota_detail', JSON.stringify(anggota));
  this.navCtrl.navigateForward('/anggota-detail');
}

async goToDetail(anggota: any) {
  await this.searchModal?.dismiss();
  await this.opsiModal?.dismiss(); // ⬅ Tutup modal opsi jika masih terbuka
  localStorage.setItem('anggota_detail', JSON.stringify(anggota));
  this.navCtrl.navigateForward('/anggota-detail');
}


  goToForm() {
    this.navCtrl.navigateForward('/anggota-form');
  }

  loadAnggota() {
    const data = localStorage.getItem('tabel_anggota');
    this.anggotaList = data ? JSON.parse(data) : [];
  }

  doRefresh(event: any) {
    this.loadAnggota();
    setTimeout(() => {
      event.target.complete(); // selesai loading
    }, 1000);
  }

  exportToPdf() {
    const dataAnggota = JSON.parse(localStorage.getItem('tabel_anggota') || '[]');
  
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('LAPORAN DATA ANGGOTA', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
  
    const headers = [['No', 'Nama Anggota', 'Alamat']];
    const rows = dataAnggota.map((item: any, index: number) => [
      index + 1,
      item.nama,
      item.alamat
    ]);
  
    autoTable(doc, {
      startY: 30,
      head: headers,
      body: rows,
      styles: { halign: 'center' },
      headStyles: { fillColor: [45, 45, 45] },
    });
  
    const pdfOutput = doc.output('blob');
    const fileName = `laporan-anggota-${new Date().getTime()}.pdf`;
    const downloadPath = this.file.externalRootDirectory + 'Download/';
  
    this.file.writeFile(downloadPath, fileName, pdfOutput, { replace: true })
      .then(() => {
        console.log('PDF disimpan di:', downloadPath + fileName);
  
        try {
          cordova.plugins.MediaScannerPlugin.scanFile(downloadPath + fileName);
        } catch (err) {
          console.warn('MediaScanner gagal:', err);
        }
  
        this.fileOpener.open(downloadPath + fileName, 'application/pdf')
          .then(() => console.log('File dibuka'))
          .catch(err => {
            console.error('Gagal membuka file:', err);
            alert('File berhasil disimpan, tetapi tidak dapat dibuka. Coba buka secara manual.');
          });
  
        // this.modal?.dismiss(); // jika kamu pakai modal
      })
      .catch(err => {
        console.error('Gagal menyimpan PDF:', err);
        alert('Terjadi kesalahan saat menyimpan file PDF.');
      });
  }
  
  
}
