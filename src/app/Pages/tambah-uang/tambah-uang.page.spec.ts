import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TambahUangPage } from './tambah-uang.page';

describe('TambahUangPage', () => {
  let component: TambahUangPage;
  let fixture: ComponentFixture<TambahUangPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TambahUangPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
