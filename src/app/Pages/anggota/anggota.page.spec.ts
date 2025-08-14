import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnggotaPage } from './anggota.page';

describe('AnggotaPage', () => {
  let component: AnggotaPage;
  let fixture: ComponentFixture<AnggotaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AnggotaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
