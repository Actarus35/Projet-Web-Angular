import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { MapCreateDTO, MapDTO, MapNameDTO } from '../models/map';

@Injectable({
  providedIn: 'root'
})

/**
 * Service gérant les requêtes REST
 */

export class RestService {
  private readonly baseUrl = '/api/game'
  private readonly jsonHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });

  // Injection de dépendance permettant de gérer les requêtes http pour l'API
  constructor(private http:HttpClient){}

  // POST permettant la création d'une map dans le backend
  createMap(newMap: MapCreateDTO): Observable<MapDTO> {
    return this.http
      .post<MapDTO>(`${this.baseUrl}/map`, newMap, {headers: this.jsonHeaders})
      .pipe(catchError(this.handleError));

  }

  // GET permettant de récupérer la liste des maps existantes stockées dans le backend
  getMapList(): Observable<MapNameDTO[]> {
    return this.http
      .get<MapNameDTO[]>(`${this.baseUrl}/map`)
      .pipe(catchError(this.handleError));
  }

  // GET permettant de récupérer une map grâce à son id
  getMap(id: number): Observable<MapDTO> {
    return this.http
      .get<MapDTO>(`${this.baseUrl}/map/${id}`)
      .pipe(catchError(this.handleError));
  }

  // DELETE permettant de supprimer une map grâce à son id
  deleteMap(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/map/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Handler permettant de gérer les erreurs relatives aux requêtes HTTP
  private handleError(err: HttpErrorResponse) {
    const msg = err.error?.message || err.statusText || 'HTTP error';
    return throwError(() => new Error(msg));
  }
}
