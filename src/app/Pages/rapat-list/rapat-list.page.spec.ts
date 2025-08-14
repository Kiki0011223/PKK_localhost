import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RapatListPage } from './rapat-list.page';

describe('RapatListPage', () => {
  let component: RapatListPage;
  let fixture: ComponentFixture<RapatListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RapatListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
