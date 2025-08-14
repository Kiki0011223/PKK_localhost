import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  IonModal,
  IonDatetime,
  NavController,
  IonInput,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tarik-uang',
  templateUrl: './tarik-uang.page.html',
  styleUrls: ['./tarik-uang.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonText,
    IonCard,
    IonButton,
    IonModal,
    IonDatetime,
    IonInput,
  ]
})
export class TarikUangPage implements OnInit {
  @ViewChild('dateModal') dateModal?: IonModal;

  nominalTarik: number | null = null;
  selectedDateText: string = '';
  selectedDateValue: string = '';
  id_anggota: number | null = null;
  saldoSementara: number = 0;

  navCtrl = inject(NavController);

  ngOnInit() {
    const detail = JSON.parse(localStorage.getItem('tabungan_detail') || '{}');
    this.id_anggota = detail.id || detail.id_anggota || 0;
    this.saldoSementara = detail.nominal || 0;
  }

  openDatePicker() {
    this.dateModal?.present();
  }

  confirmDate(event: any) {
    this.selectedDateValue = event.detail.value;
    this.selectedDateText = this.getFormattedTanggal(this.selectedDateValue);
    this.dateModal?.dismiss();
  }

  
  getFormattedTanggal(tanggalStr: string): string {
    const tanggal = new Date(tanggalStr);
    
    const hari = tanggal.toLocaleDateString('id-ID', { weekday: 'long' });
    const tanggalNum = tanggal.getDate();
    const bulan = tanggal.toLocaleDateString('id-ID', { month: 'long' });
    const tahun = tanggal.getFullYear();
  
    return `${hari}, ${tanggalNum} ${bulan} ${tahun}`;
  }

  cancelDate() {
    this.dateModal?.dismiss();
  }

  simpanData() {
    if (!this.nominalTarik || !this.selectedDateValue) {
      alert('Harap isi nominal dan tanggal!');
      return;
    }

    if (this.nominalTarik > this.saldoSementara) {
      alert('Saldo tidak mencukupi!');
      return;
    }

    const dataBaru = {
      id: Date.now(),
      id_anggota: this.id_anggota,
      nominal: this.nominalTarik,
      tanggal: this.selectedDateValue,
      jenis: 'tarik',
      created_at: new Date().toISOString(),
    };

    // Simpan ke history_tabungan
    const history = JSON.parse(localStorage.getItem('history_tabungan') || '[]');
    history.push(dataBaru);
    localStorage.setItem('history_tabungan', JSON.stringify(history));

    // Update tabel_tabungan
    const tabel = JSON.parse(localStorage.getItem('tabel_tabungan') || '[]');
    const index = tabel.findIndex((t: any) => t.id_anggota === this.id_anggota);
    if (index > -1) {
      tabel[index].nominal = Math.max((parseInt(tabel[index].nominal) || 0) - this.nominalTarik, 0);
    }
    localStorage.setItem('tabel_tabungan', JSON.stringify(tabel));

    // Update tabungan_detail
    const detail = JSON.parse(localStorage.getItem('tabungan_detail') || '{}');
    if (detail && detail.id_anggota === this.id_anggota) {
      detail.nominal = tabel[index]?.nominal || 0;
      localStorage.setItem('tabungan_detail', JSON.stringify(detail));
    }

    // Navigasi kembali
    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
  }
}
