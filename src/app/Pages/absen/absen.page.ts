import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonFooter,
  IonButton,
  IonText,
  IonCard,NavController,
  IonToast, IonItem, IonLabel,  IonSelect,
  IonSelectOption, } from '@ionic/angular/standalone';

@Component({
  selector: 'app-absen',
  templateUrl: './absen.page.html',
  styleUrls: ['./absen.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, 
    IonToast,
    IonCard,
    IonText,
    IonButton,
    IonFooter,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,  IonSelect,
    IonSelectOption,
  ],
})
export class AbsenPage {
  rapat: any = null;
  showToast = false;
  toastMessage = '';
  searchText: string = ''; // ← Tambah ini

  constructor(private navCtrl: NavController){
    
  }
  ngOnInit() {
    this.loadRapat();
  }

  ionViewWillEnter() {
    this.loadRapat();
  }

  loadRapat() {
    const stored = localStorage.getItem('rapat_detail');
    this.rapat = stored ? JSON.parse(stored) : null;
  }

  updateStatus(index: number, value: string) {
    this.rapat.absen[index].status_absen = value;
  }

  get filteredAbsen() {
    if (!this.rapat?.absen) return [];
    return this.rapat.absen.filter((a: any) =>
      a.nama.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  simpanData() {
    const rapatListRaw = localStorage.getItem('tabel_rapat');
    let rapatList = rapatListRaw ? JSON.parse(rapatListRaw) : [];

    const index = rapatList.findIndex((r: any) => r.id === this.rapat.id);
    if (index !== -1) {
      rapatList[index].absen = this.rapat.absen;
      localStorage.setItem('tabel_rapat', JSON.stringify(rapatList));
    }

    localStorage.setItem('rapat_detail', JSON.stringify(this.rapat));
    this.toastMessage = 'Absen berhasil disimpan';
    this.showToast = true;
    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);

  }
}

