import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnggotaFormPage } from './anggota-form.page';

describe('AnggotaFormPage', () => {
  let component: AnggotaFormPage;
  let fixture: ComponentFixture<AnggotaFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AnggotaFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
