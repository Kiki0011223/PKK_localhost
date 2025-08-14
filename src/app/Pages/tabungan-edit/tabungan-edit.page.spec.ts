import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabunganEditPage } from './tabungan-edit.page';

describe('TabunganEditPage', () => {
  let component: TabunganEditPage;
  let fixture: ComponentFixture<TabunganEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TabunganEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
