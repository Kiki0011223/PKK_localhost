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
  IonIcon,
  IonButtons,
  IonBackButton,
  IonButton,
  IonCard,
  IonModal, IonToast, IonRefresher, IonRefresherContent, IonTextarea, IonFooter } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

declare var cordova: any;

@Component({
  selector: 'app-rapat-detail',
  templateUrl: './rapat-detail.page.html',
  styleUrls: ['./rapat-detail.page.scss'],
  providers: [File, FileOpener, AndroidPermissions],
  standalone: true,
  imports: [IonFooter, IonTextarea, IonRefresherContent, IonRefresher, IonToast, 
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
    FormsModule,
  ]
})
export class RapatDetailPage  {

  catatan: string = '';
  rapat: any;
  showConfirmModal = false;

  toastMessage = '';
  showToast = false;

  constructor
   (private file: File,
    private fileOpener: FileOpener,private androidPermissions: AndroidPermissions,
    private navCtrl: NavController) {}

  async ionViewWillEnter() {
    this.getcatatan();
    this.loadrapat();
    await this.checkPermissions();
  }

  async checkPermissions() {
    const permission = this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE;
    const result = await this.androidPermissions.checkPermission(permission);
    if (!result.hasPermission) {
      await this.androidPermissions.requestPermission(permission);
    }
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
    this.navCtrl.navigateForward('/rapat-edit');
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
  
  exportToPdf() {
    const dataRapat = JSON.parse(localStorage.getItem('rapat_detail') || '{}');
  
    const doc = new jsPDF();
  
    const namaRapat = dataRapat?.nama_rapat || '-';
    const tanggal = dataRapat?.tanggal_rapat || '-';
    const catatan = dataRapat?.catatan || '-';
  
    // Judul Tengah
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`Laporan Data Acara ${namaRapat}`, doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
  
    // Tabel Informasi Rapat
    autoTable(doc, {
      startY: 30,
      head: [['No', 'Tanggal', 'Nama Acara', 'Catatan']],
      body: [[1, tanggal, namaRapat, catatan]],
      styles: { fontSize: 10 },
      headStyles: { fillColor: [100, 100, 100] },
    });
  
    // Spacer + Judul Kehadiran
    let finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Data Kehadiran Anggota', 14, finalY);
  
    // Tabel Kehadiran
    const kehadiran = dataRapat?.absen || [];
  
    const rows = kehadiran.map((item: any, index: number) => [
      index + 1,
      item.nama || '-',
      item.status_absen || '-'
    ]);
  
    autoTable(doc, {
      startY: finalY + 5,
      head: [['No', 'Nama', 'Status']],
      body: rows,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [0, 102, 204] },
    });
  
    // Output PDF sebagai Blob
    const pdfOutput = doc.output('blob');
    const fileName = `laporan-rapat-${new Date().getTime()}.pdf`;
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
      })
      .catch(err => {
        console.error('Gagal menyimpan PDF:', err);
        alert('Terjadi kesalahan saat menyimpan file PDF.');
      });
  }
  
  
}


