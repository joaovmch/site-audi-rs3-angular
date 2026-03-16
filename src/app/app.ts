import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Banner } from './components/banner/banner';
import { Content } from './components/content/content';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  imports: [Header, Banner, Content, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-dream-car');
}
