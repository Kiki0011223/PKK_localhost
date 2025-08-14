import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnggotaDetailPage } from './anggota-detail.page';

describe('AnggotaDetailPage', () => {
  let component: AnggotaDetailPage;
  let fixture: ComponentFixture<AnggotaDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AnggotaDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
