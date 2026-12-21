import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SipDashboard } from './sip-dashboard';

describe('SipDashboard', () => {
  let component: SipDashboard;
  let fixture: ComponentFixture<SipDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SipDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(SipDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
