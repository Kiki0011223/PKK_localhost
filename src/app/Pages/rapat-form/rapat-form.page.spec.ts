import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RapatFormPage } from './rapat-form.page';

describe('RapatFormPage', () => {
  let component: RapatFormPage;
  let fixture: ComponentFixture<RapatFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RapatFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
