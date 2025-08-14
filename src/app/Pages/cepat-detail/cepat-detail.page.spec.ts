import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CepatDetailPage } from './cepat-detail.page';

describe('CepatDetailPage', () => {
  let component: CepatDetailPage;
  let fixture: ComponentFixture<CepatDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CepatDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
