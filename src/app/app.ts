import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  // pode usar styleUrl (singular) ou styleUrls (array). Aqui vou no singular:
  styleUrl: './app.scss',
})
export class AppComponent {}
