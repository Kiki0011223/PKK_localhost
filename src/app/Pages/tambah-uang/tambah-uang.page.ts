import { Component, ViewChild, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, IonModal, NavController } from '@ionic/angular';

@Component({
  selector: 'app-tambah-uang',
  standalone: true,
  templateUrl: './tambah-uang.page.html',
  styleUrls: ['./tambah-uang.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
})
export class TambahUangPage implements OnInit {
  @ViewChild('dateModal', { static: false }) dateModal!: IonModal;

  nominal: number | null = null;
  selectedDateValue: string = '';
  selectedDateText: string = '';
  id_anggota:  number | null = null; // default: 0 agar tidak tertukar

  navCtrl = inject(NavController);

  ngOnInit() {
    const detail = JSON.parse(localStorage.getItem('tabungan_detail') || '{}');
    this.id_anggota = detail.id || detail.id_anggota || 0;
  }

  openDatePicker() {
    this.dateModal?.present();
  }

  confirmDate(event: any) {
    this.selectedDateValue = event.detail.value;
    this.selectedDateText = this.getFormattedTanggal(this.selectedDateValue);
    this.dateModal?.dismiss();
  }

  cancelDate() {
    this.dateModal?.dismiss();
  }

  simpanData() {
    if (!this.nominal || !this.selectedDateValue) {
      alert('Harap isi nominal dan tanggal!');
      return;
    }
  
    const dataBaru = {
      id: Date.now(),
      id_anggota: this.id_anggota,
      nominal: this.nominal,
      tanggal: this.selectedDateValue,
      jenis: 'tambah',
      created_at: new Date().toISOString(),
    };
  
    // Tambahkan ke tabungan
    const dataLama = JSON.parse(localStorage.getItem('history_tabungan') || '[]');
    dataLama.push(dataBaru);
    localStorage.setItem('history_tabungan', JSON.stringify(dataLama));
  
    // Update ke tabel_tabungan
    const tabelTabungan = JSON.parse(localStorage.getItem('tabel_tabungan') || '[]');
    const index = tabelTabungan.findIndex((t: any) => t.id_anggota === this.id_anggota);
    if (index > -1) {
      tabelTabungan[index].nominal =
        (parseInt(tabelTabungan[index].nominal) || 0) + this.nominal;
    } else {
      tabelTabungan.push({ id_anggota: this.id_anggota, nominal: this.nominal });
    }
    localStorage.setItem('tabel_tabungan', JSON.stringify(tabelTabungan));
  
    // ✅ Update juga tabungan_detail
    const detail = JSON.parse(localStorage.getItem('tabungan_detail') || '{}');
    if (detail && detail.id_anggota === this.id_anggota) {
      detail.nominal = tabelTabungan[index > -1 ? index : tabelTabungan.length - 1].nominal;
      localStorage.setItem('tabungan_detail', JSON.stringify(detail));
    }
  
    // Kembali ke halaman sebelumnya
    setTimeout(() => {
      this.navCtrl.back();
    }, 1000);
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
