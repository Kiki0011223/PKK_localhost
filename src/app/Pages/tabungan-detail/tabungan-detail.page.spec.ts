import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabunganDetailPage } from './tabungan-detail.page';

describe('TabunganDetailPage', () => {
  let component: TabunganDetailPage;
  let fixture: ComponentFixture<TabunganDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TabunganDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
