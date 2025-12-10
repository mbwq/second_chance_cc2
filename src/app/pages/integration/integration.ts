import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-integration',
  imports: [CommonModule],
  templateUrl: './integration.html',
  styleUrl: './integration.scss',
})
export class Integration {
  hovered = '';
}
