import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('temario');
  data: any;

  constructor(private http: HttpClient) {}

  fetchData() {
    this.http.get('http://127.0.0.1:3000/juegos').subscribe(response => {
      this.data = response;
    });
  }
}

