import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RapatDetailPage } from './rapat-detail.page';

describe('RapatDetailPage', () => {
  let component: RapatDetailPage;
  let fixture: ComponentFixture<RapatDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RapatDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
