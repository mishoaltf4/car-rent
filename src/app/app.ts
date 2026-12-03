import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from './shared/button/button';
import { Card } from './shared/card/card';
import { Header } from './shared/layout/header/header';

@Component({
  imports: [RouterOutlet, Button, Card, Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('car-rent-app');
}
