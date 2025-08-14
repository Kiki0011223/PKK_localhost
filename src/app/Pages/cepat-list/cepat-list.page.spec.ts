import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CepatListPage } from './cepat-list.page';

describe('CepatListPage', () => {
  let component: CepatListPage;
  let fixture: ComponentFixture<CepatListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CepatListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
