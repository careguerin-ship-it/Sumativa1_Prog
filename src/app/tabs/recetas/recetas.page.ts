import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-recetas',
  templateUrl: './recetas.page.html',
  styleUrls: ['./recetas.page.scss'],
  standalone:false
})
export class RecetasPage implements OnInit {

   recetas = [
    {
      nombre: 'Pack Supremo Saludable',
      descripcion: 'Este pack es ideal para tu familia, contiene 3 Kilos frutas de estación + 3 kilos de verduras mixtas + 1 kilo de Tomates + 1 lechuga fresca',
      imagen: '/assets/img/recetas/receta1.jpg',
    },
    {
      nombre: 'Pack Premium',
      descripcion: 'Este pack con frutas premium contiene 2 Kilos frutas de estación + 2 kilos de verduras a elección + 1 lechuga fresca',
      imagen: '/assets/img/recetas/receta2.jpg',
    }, 
    {
      nombre: 'Pack básico',
      descripcion: 'Este Pack es ideal para parejas, contiene 2 kilos de frutas a elección + 2 kilos de verduras de estación + 1 lechuga fresca',
      imagen: '/assets/img/recetas/receta3.jpg',
    }, 
    {
      nombre: 'Pack Personal',
      descripcion: 'Este Pack lo aman quienes viven solos y cuidan de su salud, contiene 2 kilos de frutas a elección + 1 kilo de verduras mixtas + 1 lechuga + 1 kilo de Tomates',
      imagen: '/assets/img/recetas/receta4.jpg',
    }, 
    {
      nombre: 'Pack ahorrativo',
      descripcion: 'En este Pack te puedes llevar 4 kilos de frutas y verduras al azar',
      imagen: '/assets/img/recetas/receta5.jpg',
    }, 
    {
      nombre: 'Pack de la Huerta',
      precio: 2.0,
      descripcion: 'En este Pack disfruta de un mix de Frutas y verduras de estación',
      imagen: '/assets/img/recetas/receta6.jpg',

    }
    // Agrega más recetas hasta llegar a 10
  ];


  constructor() { }

  ngOnInit() {
  }

}
