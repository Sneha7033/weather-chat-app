import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css'],
})
export class WeatherComponent {
  city: string = '';
  temperature?: number;
  windSpeed?: number;
  description?: string;
  iconUrl?: string;
  error?: string;

  constructor(private weatherService: WeatherService) {}

  getWeather(): void {
    this.error = undefined;

    if (!this.city.trim()) {
      this.error = 'Enter a city';
      return;
    }

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.temperature = data.main?.temp;
        this.windSpeed = data.wind?.speed;
        this.description = data.weather?.[0]?.description;

        const code = data.weather?.[0]?.icon;
        this.iconUrl = code
          ? `https://openweathermap.org/img/wn/${code}@2x.png`
          : undefined;

        this.error = undefined;
      },
      error: () => {
        this.error = 'Could not fetch weather. Check city name.';
        this.temperature = undefined;
        this.windSpeed = undefined;
        this.description = undefined;
        this.iconUrl = undefined;
      },
    });
  }
}
