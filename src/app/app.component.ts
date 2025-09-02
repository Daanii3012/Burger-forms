import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BurgerListComponent } from './pages/burger-list/burger-list/burger-list.component';
import { BurguerFormComponent } from './components/burguer-form/burguer-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BurgerListComponent, BurguerFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'burguer-forms';
}
