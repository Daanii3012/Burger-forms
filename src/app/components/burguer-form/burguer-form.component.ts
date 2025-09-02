import { Component, Input } from '@angular/core';
import { Burger } from '../../JSON-models/food.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-burguer-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './burguer-form.component.html',
  styleUrls: ['./burguer-form.component.css']
})
export class BurguerFormComponent {
  @Input() burger!: Burger;

  guardarBurger() {
    // copia del objeto quitando imageUrl
    const { imageUrl, ...burgerSinImagen } = this.burger;

    const payload = {
      message: 'Hamburguesa guardada correctamente',
      burger: burgerSinImagen
    };

    console.log(' Enviando JSON simulado:', JSON.stringify(payload, null, 2));
    alert(` ${this.burger.name} guardada`);
  }
}
