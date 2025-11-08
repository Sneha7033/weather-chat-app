import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GptResp {
  text: string;
}

@Injectable({
  providedIn: 'root',
})
export class GptService {
  private readonly endpoint = 'http://localhost:3000/api/gpt';

  constructor(private http: HttpClient) {}

  ask(prompt: string): Observable<GptResp> {
    return this.http.post<GptResp>(this.endpoint, { prompt });
  }
}
