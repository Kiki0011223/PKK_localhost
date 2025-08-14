import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonInput,
  IonText,
  IonButtons,
  IonBackButton,
  IonToast
} from '@ionic/angular/standalone';

import { NavController, Platform } from '@ionic/angular';
import { FileChooser } from '@awesome-cordova-plugins/file-chooser/ngx';
import { FilePath } from '@awesome-cordova-plugins/file-path/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';


import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';

@Component({
  selector: 'app-import',
  templateUrl: './import.page.html',
  styleUrls: ['./import.page.scss'],
  standalone: true,
  providers: [FileChooser, FilePath, File, AndroidPermissions],
  imports: [
    IonToast,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonInput,
    IonText,
    CommonModule,
    FormsModule
  ]
})
export class ImportPage {
  // Hindari menggunakan `File` karena bentrok dengan plugin
  selectedFileName: string = '';
  message: string = '';
  message2: string = '';
  message3: string = '';
  message4: string = '';
  showToast = false;
  toastMessage = '';

  constructor(
    private navCtrl: NavController,
    private fileChooser: FileChooser,
    private filePath: FilePath,
    private file: File,
    private platform: Platform,
    private androidPermissions: AndroidPermissions
  ) {this.requestPermission();}

  ionViewDidEnter() {
    this.androidPermissions.checkPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE).then(
      result => {
        if (!result.hasPermission) {
          this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
        }
      },
      err => {
        this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
      }
    );
  }

  requestPermission() {
    this.androidPermissions.checkPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE).then(
      result => {
        if (!result.hasPermission) {
          this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
        }
      },
      err => {
        this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
      }
    );
  }
  async syncData() {
    try {
      const uri = await this.fileChooser.open();
      console.log('URI:', uri);
  
      const filePath = await this.filePath.resolveNativePath(uri);
      console.log('Resolved path:', filePath);
  
      const pathParts = filePath.split('/');
      const fileName = pathParts.pop()!;
      const dirPath = pathParts.join('/');
  
      const fileEntry = await this.file.readAsText(dirPath, fileName);
      console.log('File content:', fileEntry);
  
      const json = JSON.parse(fileEntry);
  
      if (json.tabel_anggota && json.tabel_tabungan && json.tabel_rapat) {
        localStorage.setItem('tabel_anggota', JSON.stringify(json.tabel_anggota));
        localStorage.setItem('tabel_tabungan', JSON.stringify(json.tabel_tabungan));
        localStorage.setItem('tabel_rapat', JSON.stringify(json.tabel_rapat));
        this.toastMessage = 'Data berhasil disinkronkan';
        this.showToast = true;
  
        setTimeout(() => {
          this.navCtrl.navigateForward('/tabs/home');
        }, 1000);
      } else {
        this.message = 'Format data tidak valid';
        console.warn('Invalid JSON structure');
      }
    } catch (err) {
      console.error('Gagal membaca file:', err);
      this.message = 'Gagal membaca file';
    }
  }
  
  

  // async syncData() {
  //   try {
  //     const uri = await this.fileChooser.open();
  //     this.message = 'URI: ' + uri;
  
  //     const filePath = await this.filePath.resolveNativePath(uri);
  //     this.message2 += '\nResolved path: ' + filePath;
  
  //     const pathParts = filePath.split('/');
  //     const fileName = pathParts.pop()!;
  //     const fileDir = pathParts.join('/');
  
  //     const fileContent = await this.file.readAsText(fileDir, fileName);
  //     const json = JSON.parse(fileContent);
  
  //     if (json.tabel_anggota && json.tabel_tabungan && json.tabel_rapat) {
  //       localStorage.setItem('tabel_anggota', JSON.stringify(json.tabel_anggota));
  //       localStorage.setItem('tabel_tabungan', JSON.stringify(json.tabel_tabungan));
  //       localStorage.setItem('tabel_rapat', JSON.stringify(json.tabel_rapat));
  
  //       this.toastMessage = 'Data berhasil disinkronkan';
  //       this.showToast = true;
  
  //       setTimeout(() => {
  //         this.navCtrl.navigateForward('/tabs/home');
  //       }, 1000);
  //     } else {
  //       this.message3 = 'Format data tidak valid';
  //     }
  //   } catch (error) {
  //     this.message4 = 'Gagal membaca file\nError: ' + error;
  //     console.error('Sync Error:', error);
  //   }
  // }
  
}
