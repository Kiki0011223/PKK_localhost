import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonImg, IonText, IonFooter } from '@ionic/angular/standalone';
import { NavController, Platform } from '@ionic/angular';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: true,
  imports: [IonFooter, IonText, IonImg, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class WelcomePage implements OnInit {

  constructor(
    private move: NavController,
    private platform: Platform
  ) {}

  ngOnInit() {
    setTimeout(() => {
      this.move.navigateForward('/tabs/home' , { replaceUrl: true }); // Navigasi tanpa menyimpan history
    }, 4000);

    this.platform.backButton.subscribeWithPriority(9999, () => {
      // Blokir tombol back di halaman ini
    });
  }

}
