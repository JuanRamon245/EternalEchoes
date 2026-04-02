import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //Titulo de la web
  title = 'eternal-echoes';

   //Sirve para detectar un elemento de la web para referenciarse y usarse más adelante
  @ViewChild('bgAudio') audioPlayer!: ElementRef<HTMLAudioElement>;

  //Metodo para ejecutar el audio cuando se despues de que la seccion se inicie, pero cuando se haga click a la web, porque los propiso navegadores cancelan el sonidod e la web automaticamente si lo detectan al iniciarse
  ngAfterViewInit() {
    const audio = this.audioPlayer.nativeElement;
    audio.volume = 0.2;

    const startAudio = () => {
      audio.play().then(() => {
        document.removeEventListener('click', startAudio);
      }).catch(err => {
        console.log("Esperando a un click en la pantalla para sonar.");
      });
    };

    document.addEventListener('click', startAudio);
  }
}
