import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonText, IonImg, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonModal, IonIcon, IonCol, IonGrid, IonRow, IonRefresher, IonRefresherContent, IonToast } from '@ionic/angular/standalone';
// import { saveAs } from 'file-saver';

// import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
// import { Share } from '@capacitor/share';

import { File } from '@awesome-cordova-plugins/file/ngx';
import { FileOpener } from '@awesome-cordova-plugins/file-opener/ngx';
import { FileChooser } from '@awesome-cordova-plugins/file-chooser/ngx';
import { Platform } from '@ionic/angular';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';


import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';


declare var cordova: any;


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [AndroidPermissions, FileOpener, SocialSharing],
  imports: [IonToast, IonRefresherContent, IonRefresher, IonRow, CommonModule, FormsModule,IonGrid, IonCol, IonIcon, IonModal, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonImg, IonText, IonItem, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {

  
  showToast = false;
toastMessage = '';

  @ViewChild(IonModal) modal!: IonModal;

  totalAnggota: number = 0;
  totalTabungan: number = 0;
  perkumpulanTerakhir: any = null;

  constructor(
    private navCtrl: NavController,
    private file: File,
    private fileChooser: FileChooser,
    private platform: Platform,
    private androidPermissions: AndroidPermissions,
    private fileOpener: FileOpener,
    private socialSharing: SocialSharing
  ) {}

  ionViewWillEnter() {
    this.hitungTotalAnggota();
    this.hitungTotalTabungan();
    this.getPerkumpulanTerakhir();
  }

  goToRapatDetail() {
    if (this.perkumpulanTerakhir) {
      localStorage.setItem('rapat_detail', JSON.stringify(this.perkumpulanTerakhir));
      this.navCtrl.navigateForward('/rapat-detail');
    }
  }
  

  hitungTotalAnggota() {
    const data = localStorage.getItem('tabel_anggota');
    const anggota = data ? JSON.parse(data) : [];
    this.totalAnggota = anggota.length;
  }

  hitungTotalTabungan() {
    const data = localStorage.getItem('tabel_tabungan');
    const tabungan = data ? JSON.parse(data) : [];
    this.totalTabungan = tabungan.reduce((sum: number, item: any) => {
      return sum + (item.nominal || 0);
    }, 0);
  }

  getPerkumpulanTerakhir() {
    const data = JSON.parse(localStorage.getItem('tabel_rapat') || '[]');
  
    if (data.length > 0) {
      // Urutkan berdasarkan tanggal (dari terbaru)
      const sorted = data.sort((a: any, b: any) =>
        new Date(b.tanggal_rapat).getTime() - new Date(a.tanggal_rapat).getTime()
      );
  
      // Ambil yang paling baru
      this.perkumpulanTerakhir = sorted[0];
    }
  }

  newRapat(){
    this.navCtrl.navigateForward('/rapat-form')
  }

  absenCatatan(){
    this.navCtrl.navigateForward('/cepat-list')
  }

  getFormattedTanggal(tanggalStr: string): string {
    if (!tanggalStr || isNaN(Date.parse(tanggalStr))) {
      return '-';
    }
  
    const tanggal = new Date(tanggalStr);
  
    const hari = tanggal.toLocaleDateString('id-ID', { weekday: 'long' });
    const tanggalNum = tanggal.getDate();
    const bulan = tanggal.toLocaleDateString('id-ID', { month: 'long' });
    const tahun = tanggal.getFullYear();
  
    return `${hari}, ${tanggalNum} ${bulan} ${tahun}`;
  }
  

  doRefresh(event: any) {
    this.hitungTotalAnggota();
    this.hitungTotalTabungan();
    this.getPerkumpulanTerakhir();
    setTimeout(() => {
      event.target.complete(); // selesai loading
    }, 1000);
  }

  async exportData() {
    const data = {
      tabel_anggota: JSON.parse(localStorage.getItem('tabel_anggota') || '[]'),
      tabel_tabungan: JSON.parse(localStorage.getItem('tabel_tabungan') || '[]'),
      tabel_rapat: JSON.parse(localStorage.getItem('tabel_rapat') || '[]'),
      history_tabungan: JSON.parse(localStorage.getItem('history_tabungan') || '[]'),
    };
  
    const jsonContent = JSON.stringify(data, null, 2);
    const fileName = `data-export-${Date.now()}.json`;
    const blob = new Blob([jsonContent], { type: 'application/json' });
  
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64data = reader.result as string;
  
      try {
        await this.socialSharing.share(
          'Berikut data export file PKK',
          fileName,
          base64data, // base64 file
        );
        this.toastMessage = '✅ File berhasil dikirim via WhatsApp';
        this.showToast = true;
      } catch (err) {
        console.error('Gagal share file:', err);
        this.toastMessage = '❌ Gagal mengirim file.';
        this.showToast = true;
      }
    };
  
    reader.readAsDataURL(blob);
  }
  
  
  
  saveToPKKFolder(blob: Blob, fileName: string) {
    const rootPath = this.file.externalRootDirectory;
    const folderName = 'PKK';
  
    this.file.checkDir(rootPath, folderName).then(() => {
      this.tulisFile(rootPath + folderName + '/', fileName, blob);
    }).catch(() => {
      this.file.createDir(rootPath, folderName, false).then(() => {
        this.tulisFile(rootPath + folderName + '/', fileName, blob);
      }).catch(err => {
        console.error('Gagal membuat folder PKK:', err);
        this.toastMessage = 'Gagal membuat folder penyimpanan.';
        this.showToast = true;
      });
    });
  }
  
  tulisFile(path: string, fileName: string, blob: Blob) {
    this.file.writeFile(path, fileName, blob, { replace: true }).then(() => {
      this.toastMessage = `✅ File berhasil disimpan di:\n${path}${fileName}`;
      this.showToast = true;
    }).catch(err => {
      console.error('Gagal menyimpan file:', err);
      this.toastMessage = '❌ Gagal menyimpan file.';
      this.showToast = true;
    });
  }
  
  
  
  goToImportPage() {
    this.modal?.dismiss();
    setTimeout(() => {
      this.navCtrl.navigateForward('/import'); // navigasi setelah modal tertutup
    }, 500);
  }
}
