import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simule',
  imports: [],
  templateUrl: './simule.html',
  styleUrl: './simule.scss',
})
export class Simule {
    loading = true;
  errorMessage = '';
  data: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Exemple d'appel API (JSONPlaceholder)
    this.http.get('https://jsonplaceholder.typicode.com/posts/1')
      .subscribe({
        next: (response) => {
          this.data = response;
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Erreur lors du chargement des données';
          this.loading = false;
        }
      });
  }
}
