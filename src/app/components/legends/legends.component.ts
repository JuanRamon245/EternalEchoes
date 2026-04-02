import { GroupServices } from './../../services/group.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RockGroup } from '../../models/group.model';

@Component({
  selector: 'app-legends',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './legends.component.html',
  styleUrl: './legends.component.css'
})
export class LegendsComponent implements OnInit {

  //Variables de un array para guardar los grupos de musica de la web y del indice para saber en donde estamos del carrusel
  grupoRock: RockGroup[] = [];
  indice = 0;

  //Constructor para los grupos de musica de la web
  constructor(private groupServices: GroupServices) {}

  //Metodo para cargar los grupos de rock al array creado
  ngOnInit() {
    this.grupoRock = this.groupServices.getGrupoRock();
  }

  //Metodo para sacar la informacion del grupo de rock asociado al indice del carrusel
  get grupoActualRock(): RockGroup {
    return this.grupoRock[this.indice];
  }

  //Metodo para avanzar en el carrusel
  siguienteGrupo() {
    this.indice = (this.indice + 1) % this.grupoRock.length;
  }

  //Metodo para retroceder en el carrusel
  anteriorGrupo() {
    this.indice = (this.indice - 1 + this.grupoRock.length) % this.grupoRock.length;
  }

  //Metodo para obtener el indice del card donde estemos de la web y poder movernos a donde pulse el usuario de los indices
  goToLegend(index: number) {
    this.indice = index;
  }
}
