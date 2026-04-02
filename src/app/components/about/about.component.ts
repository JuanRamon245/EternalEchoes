import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  //Clase informacion que guarda el contenido de los cards de la pagina 'sobre la web'
  informacion = [
    {
      icono: 'bi-music-note-beamed',
      titulo: 'ACTUACIONES LEGENDARIAS',
      descripcion: 'Vive los grandes éxitos interpretados por artistas tributo de talla mundial.'
    },
    {
      icono: 'bi-people-fill',
      titulo: 'ENCUENTROS EXCLUSIVOS',
      descripcion: 'Únete a miles de fans para celebrar a las leyendas que definieron la historia del rock.'
    },
    {
      icono: 'bi-trophy-fill',
      titulo: 'NOCHE INOLVIDABLE',
      descripcion: 'Un evento único e irrepetible en el emblemático Movistar Arena.'
    }
  ];
}
