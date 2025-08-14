import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RapatEditPage } from './rapat-edit.page';

describe('RapatEditPage', () => {
  let component: RapatEditPage;
  let fixture: ComponentFixture<RapatEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RapatEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
