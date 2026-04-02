import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  //Variables para saber si el menu del movil esta abierto y para saber si el usuario se ha desplazado de la zona inicial de la web (ha scroleado hacia abajo)
  isScrolled = false;
  menuMovilAbierto = false;

  //Clase navegacion que guarda el contenido de los enlaces para viajar en la web, aunque solo por ahora tiene el landing y se que no tiene pero es más estetico el footer así
  navegacion = [
    { nombre: 'INICIO', route: '/', fragment: undefined },
    { nombre: 'SOBRE NOSOTROS', route: '/', fragment: 'about' },
    { nombre: 'LEYENDAS', route: '/', fragment: 'legends' }
  ];

  //Metodo para detectar si se ha scroleado lo suficiente hacia abajo
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  //Metodo para abrir el menu movil
  abrirMenuMovil() {
    this.menuMovilAbierto = !this.menuMovilAbierto;
  }

  //Metodo para cerrar el menu movil
  cerrarMenuMovil() {
    this.menuMovilAbierto = false;
  }

  //Metodo para viajar entre las diferentes secciones de la pagina web. Tambien lo hace de forma limpia y siin ser un teletransporte brusco
  viajarSeccion(fragment: string | undefined) {
    this.cerrarMenuMovil();
    if (fragment) {
      setTimeout(() => {
        const elemento = document.getElementById(fragment);
        if (elemento) {
          elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }

  //Metodo para cerrar el menu movil cuando el ancho de una pantalla es mayor a la considerada para que aparezca el boton para abrir el menu movil.
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (window.innerWidth > 991) {
      this.menuMovilAbierto = false;
    }
  }
}
