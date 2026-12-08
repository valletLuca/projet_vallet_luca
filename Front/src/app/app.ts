import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeader } from './core/app-header/app-header';
import { ToastOutlet } from './core/toast/toast-outlet';

@Component({
  selector: 'app-root',
  imports: [AppHeader, RouterOutlet, ToastOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
