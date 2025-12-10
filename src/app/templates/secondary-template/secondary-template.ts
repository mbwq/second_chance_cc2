import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-secondary-template',
  imports: [RouterOutlet, Header],
  templateUrl: './secondary-template.html',
  styleUrl: './secondary-template.scss',
})
export class SecondaryTemplate {

}
