import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-land',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './land.component.html',
  styleUrl: './land.component.css'
})
export class LandComponent implements OnInit, AfterViewInit {

  //Sirve para detectar un elemento de la web para referenciarse y usarse más adelante
  @ViewChild('videoSeccion') videoElement!: ElementRef<HTMLVideoElement>;

  //Variable que guardará si el video de la web esta cargado
  isLoaded = false;

  //Metodo para ejecutar el video cuando se inicie la web
  ngOnInit() {
    setTimeout(() => {
      this.isLoaded = true;
    }, 100);
  }

  //Metodo para ejecutar el video cuando se despues de que la seccion se inicie, por si acaso no se habia ejecutado
  ngAfterViewInit() {
    const video = this.videoElement.nativeElement;
    video.muted = true;
    
    video.play().catch(error => {
      console.log("El autoplay fue bloqueado por el navegador o la ruta es incorrecta", error);
    });
  }

  //Metodo para viajar entre las diferentes secciones de la pagina web. Tambien lo hace de forma limpia y siin ser un teletransporte brusco
  viajarSeccion(sectionId: string) {
    const elemento = document.getElementById(sectionId);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}