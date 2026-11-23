import { Component } from '@angular/core';
import { MarioPageComponent } from './features/mario/mario-page/mario-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MarioPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //title = 'mario-dex';
}
