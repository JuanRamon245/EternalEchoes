import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  //Obtener el año actual para ponerlo en la web
  anoActual = new Date().getFullYear();

  //Clase redesSociales que guarda el contenido de los enlaces a las redes sociales de la web, se que no tiene pero es más estetico el footer así
  redesSociales = [
    { icono: 'bi-facebook', url: '#', nombre: 'Facebook' },
    { icono: 'bi-twitter-x', url: '#', nombre: 'Twitter' },
    { icono: 'bi-instagram', url: '#', nombre: 'Instagram' },
    { icono: 'bi-youtube', url: '#', nombre: 'YouTube' }
  ];

  //Clase links que guarda el contenido de los enlaces para viajar en la web, aunque solo por ahora tiene el landing y se que no tiene pero es más estetico el footer así
  links = [
    { nombre: 'Sobre Nosotros', route: '/', fragment: 'about' },
    { nombre: 'Leyendas', route: '/', fragment: 'legends' },
    { nombre: 'Entradas', route: '/tickets', fragment: undefined },
    { nombre: 'Contacto', route: '/', fragment: undefined }
  ];

  //Metodo añadido a los links de la web para guiar al usuario a la zona que haya clickado de forma limpia y siin ser un teletransporte brusco
  scrollToSection(fragment: string | undefined) {
    if (fragment) {
      setTimeout(() => {
        const element = document.getElementById(fragment);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }
}
