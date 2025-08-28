import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  name: string = 'Rishi Asnani';
  tagline: string = 'Frontend Developer | Designer | Creator';
  description: string = 'I build responsive, modern web applications and create digital experiences that blend creativity with functionality.';
}
