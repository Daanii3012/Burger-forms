import { Injectable } from '@angular/core';
import { Burger } from '../JSON-models/food.model';


@Injectable({
  providedIn: 'root'
})
export class BurgerService {
  private burgers: Burger[] = [
    {
      "name": "Hamburguesa Clásica",
      "category": "Almuerzo",
      "ingredients": "Carne de res, pan de hamburguesa, lechuga, tomate, cebolla, queso cheddar, mayonesa",
      "imageUrl": "https://previews.123rf.com/images/klaikungwon/klaikungwon1708/klaikungwon170800480/84547771-classic-hamburger.jpg",
      "calories": 550
    },
    {
      "name": "Hamburguesa BBQ",
      "category": "Cena",
      "ingredients": "Carne de res, pan brioche, cebolla caramelizada, queso gouda, salsa barbacoa, pepinillos",
      "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      "calories": 670
    },
    {
      "name": "Hamburguesa Vegetariana",
      "category": "Almuerzo",
      "ingredients": "Hamburguesa de garbanzos, pan integral, lechuga, tomate, cebolla morada, aguacate",
      "imageUrl": "https://www.conasi.eu/blog/wp-content/uploads/2022/05/hamburguesa-vegana-1.jpg",
      "calories": 430
    },
    {
      "name": "Hamburguesa Picante",
      "category": "Cena",
      "ingredients": "Carne de res, jalapeños, queso pepper jack, chipotle mayo, lechuga, pan de ajonjolí",
      "imageUrl": "https://vidapicante.com/wp-content/uploads/2023/09/receta-hamburguesa-chipotle.jpg",
      "calories": 620
    },
    {
      "name": "Hamburguesa de Pollo",
      "category": "Almuerzo",
      "ingredients": "Filete de pollo empanado, pan blanco, lechuga, tomate, mayonesa, mostaza",
      "imageUrl": "https://www.recetasnestle.com.ec/sites/default/files/srh_recipes/681c719667d572276a1507aea71de9ca.jpg",
      "calories": 510
    }
  ];

  getBurgers(): Burger[] {
    return this.burgers;
  }
}
