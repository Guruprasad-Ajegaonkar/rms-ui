import { TestBed } from '@angular/core/testing';

import { MovieTheater } from './movie-theater';

describe('MovieTheater', () => {
  let service: MovieTheater;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MovieTheater);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
