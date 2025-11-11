import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';  

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: false
  
})
export class ProductosPage implements OnInit {

    productos = [
    {
      nombre: 'Manzana',
      precio: 2.5,
      imagen: '/assets/img/productos/manzanas.jpg'
    },
    {
      nombre: 'Plátano',
      precio: 1.2,
      imagen: '/assets/img/productos/bananas.jpeg'
    },
    {
      nombre: 'Mango',
      precio: 3.7,
      imagen: '/assets/img/productos/mangos.jpg'
    },
    {
      nombre: 'Brocoli',
      precio: 1.5,
      imagen: '/assets/img/productos/brocoli.jpg'
    },
    {
      nombre: 'Frutillas',
      precio: 3.0,
      imagen: '/assets/img/productos/fresas.jpg'
    },
    {
      nombre: 'Kiwi',
      precio: 5.0,
      imagen: '/assets/img/productos/kiwi.jpg'
    },
    {
      nombre: 'Maracuyá',
      precio: 5.0,
      imagen: '/assets/img/productos/maracuya.jpg'
    },

  {
       nombre: 'Arándanos',
      precio: 5.0,
      imagen: '/assets/img/productos/arandanos.jpg'
    },
  
        {
      nombre: 'Tomate',
      precio: 2.0,
      imagen: '/assets/img/productos/tomates.jpg'
    },
    
        {
      nombre: 'Choclo',
      precio: 3.3,
      imagen: '/assets/img/productos/Choclos.jpg'
    },
    
        {
      nombre: 'Pimentón',
      precio: 1.0,
      imagen: '/assets/img/productos/pimenton.jpg'
    },
        {
      nombre: 'Zahanoria',
      precio: 1.1,
      imagen: '/assets/img/productos/zanahorias.jpg'
    }
  ];

  constructor(private menu: MenuController) { }


  ngOnInit() {
        this.menu.close('mainMenu');
  }

}
