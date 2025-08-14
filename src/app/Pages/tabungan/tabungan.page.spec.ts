import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabunganPage } from './tabungan.page';

describe('TabunganPage', () => {
  let component: TabunganPage;
  let fixture: ComponentFixture<TabunganPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TabunganPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
