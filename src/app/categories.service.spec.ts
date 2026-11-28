import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { CategoriesService } from './categories.service';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CategoriesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should list categories with GET', () => {
    service.getCategories().subscribe();

    const request = httpMock.expectOne('/api/categories/');
    expect(request.request.method).toBe('GET');
    expect(request.request.body).toBeNull();
    request.flush([]);
  });

  it('should add a category with only domain fields', () => {
    service.addCategory('food', 'notes').subscribe();

    const request = httpMock.expectOne('/api/categories/add');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ name: 'food', notes: 'notes' });
    request.flush(1);
  });

  it('should update a category with PATCH', () => {
    service.updateCategory(3, 'food', 'updated').subscribe();

    const request = httpMock.expectOne('/api/categories/update/3');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ name: 'food', notes: 'updated' });
    request.flush(1);
  });

  it('should delete a category without credentials in params', () => {
    service.deleteCategory(3).subscribe();

    const request = httpMock.expectOne('/api/categories/delete/3');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.params.keys()).toEqual([]);
    request.flush('deleted');
  });
});
