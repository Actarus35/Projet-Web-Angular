import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { MapCreateDTO, MapDTO, MapNameDTO } from '../models/map';

@Injectable({
  providedIn: 'root'
})
export class RestService {
  private readonly baseUrl = 'http://localhost:4444/api/game'
  private readonly jsonHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });

  constructor(private http:HttpClient){}

  createMap(newMap: MapCreateDTO): Observable<MapDTO> {
    return this.http
      .post<MapDTO>(`${this.baseUrl}/map`, newMap, {headers: this.jsonHeaders})
      .pipe(catchError(this.handleError));

  }

  getMapList(): Observable<MapNameDTO[]> {
    return this.http
      .get<MapNameDTO[]>(`${this.baseUrl}/map`)
      .pipe(catchError(this.handleError));
  }

  getMap(id: number): Observable<MapDTO> {
    return this.http
      .get<MapDTO>(`${this.baseUrl}/map/${id}`)
      .pipe(catchError(this.handleError));
  }

  deleteMap(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/map/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(err: HttpErrorResponse) {
    // Tu peux logger côté Sentry etc.
    const msg = err.error?.message || err.statusText || 'HTTP error';
    return throwError(() => new Error(msg));
  }
}
