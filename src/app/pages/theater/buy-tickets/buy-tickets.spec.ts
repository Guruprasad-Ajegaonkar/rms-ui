import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyTicketsComponent } from './buy-tickets';

describe('BuyTickets', () => {
  let component: BuyTicketsComponent;
  let fixture: ComponentFixture<BuyTicketsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyTicketsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyTicketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
