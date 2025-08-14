import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonTabButton, IonIcon, IonTabBar, IonTabs, IonFab, IonFabButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [IonFabButton, IonFab, IonTabs, IonTabBar, IonIcon, IonTabButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class TabsPage implements OnInit {
  @ViewChild(IonTabs, { static: true }) tabs!: IonTabs;
  activeTab: string | undefined = 'home';

  constructor() {}

  ngOnInit() {}

  async onTabChange() {
    this.activeTab = await this.tabs.getSelected();
  }
  
}
