import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherComponent } from './weather/weather.component';
import { ChatComponent } from './chat/chat.component';
imports: [CommonModule, WeatherComponent, ChatComponent]


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, WeatherComponent, ChatComponent], // CommonModule added
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  view: 'weather' | 'chat' = 'weather';
}
