import { Component, OnInit } from '@angular/core';
import { Burger } from '../../../JSON-models/food.model';
import { BurgerService } from '../../../services/burger.service';
import { BurguerFormComponent } from '../../../components/burguer-form/burguer-form.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-burger-list',
  imports: [CommonModule, FormsModule, BurguerFormComponent],
  templateUrl: './burger-list.component.html',
  styleUrls: ['./burger-list.component.css']
})
export class BurgerListComponent implements OnInit {
  burgers: Burger[] = [];
  categorias: string[] = ['Todas', 'Desayuno', 'Almuerzo', 'Cena'];
  categoriaSeleccionada: string = 'Todas';

  constructor(private burgerService: BurgerService) { }

  ngOnInit(): void {
    this.burgers = this.burgerService.getBurgers();
  }

  get burgersFiltradas(): Burger[] {
    if (this.categoriaSeleccionada === 'Todas') {
      return this.burgers;
    }
    return this.burgers.filter(b => b.category === this.categoriaSeleccionada);
  }
}
