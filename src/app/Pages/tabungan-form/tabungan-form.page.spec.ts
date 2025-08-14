import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabunganFormPage } from './tabungan-form.page';

describe('TabunganFormPage', () => {
  let component: TabunganFormPage;
  let fixture: ComponentFixture<TabunganFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TabunganFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
