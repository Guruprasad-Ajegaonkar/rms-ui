import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheaterShows } from './theater-shows';

describe('TheaterShows', () => {
  let component: TheaterShows;
  let fixture: ComponentFixture<TheaterShows>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TheaterShows]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TheaterShows);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
