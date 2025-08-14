import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManualBookPage } from './manual-book.page';

describe('ManualBookPage', () => {
  let component: ManualBookPage;
  let fixture: ComponentFixture<ManualBookPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManualBookPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
