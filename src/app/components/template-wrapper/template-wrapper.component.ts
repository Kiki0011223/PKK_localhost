import { Component, OnInit, Input } from '@angular/core';
import { TemplateRef } from '@angular/core';
import { IonicModule } from '@ionic/angular';
@Component({
  selector: 'app-template-wrapper',
  templateUrl: './template-wrapper.component.html',
  styleUrls: ['./template-wrapper.component.scss'],
})
export class TemplateWrapperComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

  @Input() template!: TemplateRef<any>;
  @Input() context!: any;

}
