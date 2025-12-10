import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-default-template',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './default-template.html',
  styleUrl: './default-template.scss',
})
export class DefaultTemplate {

}
