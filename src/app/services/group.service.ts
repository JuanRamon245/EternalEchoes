import { Injectable } from '@angular/core';
import { RockGroup } from '../models/group.model';

@Injectable({
  providedIn: 'root'
})

export class GroupServices {
  //Servicio creado para guardar y cargar los grupos usados en la web, asi como la informacion que contienen
  private grupoRock: RockGroup[] = [
    {
      id: 'linkinPark',
      name: 'Linkin Park',
      description: 'Los pioneros del nu-metal que definieron el sonido de una era, fusionando el rock alternativo con elementos del hip-hop y la electrónica de una manera única. Con la voz inigualable de Chester Bennington, la banda logró canalizar las emociones de millones de jóvenes, creando himnos generacionales que resuenan con una fuerza emocional cruda y una honestidad brutal que cambió el panorama del rock moderno para siempre, dejando un eco eterno en la historia de la música.',
      imageUrl: 'Linkin-Park.jpg',
      performanceImage: 'foto4.png',
      songs: [
        'Figure.09',
        'In the end',
        'Somewhere I Belong',
        'Lying from You',
        'Given Up'
      ]
    },
    {
      id: 'nirvana',
      name: 'Nirvana',
      description: 'Los abanderados del movimiento grunge de Seattle que sacudieron los cimientos de la industria musical en los años 90 con su energía cruda y su espíritu rebelde. Liderados por el carismático Kurt Cobain, Nirvana se convirtió en la voz de una generación desencantada, redefiniendo el sonido del rock alternativo con melodías inolvidables y una honestidad desgarradora que, a pesar de su breve trayectoria, dejó un legado inmortal que sigue inspirando a músicos en todo el planeta.',
      imageUrl: 'Nirvana.jpg',
      performanceImage: 'foto1.png',
      songs: [
        'Smells Like Teen Spirit',
        'In Bloom',
        'Aneurysm',
        'Heart-Shaped Box',
        'Come As You Are'
      ]
    },
    {
      id: 'metallica',
      name: 'Metallica',
      description: 'Los titanes del thrash metal y una de las fuerzas más dominantes en la historia de la música pesada, conocidos por sus riffs potentes y su complejidad rítmica inigualable. Metallica ha llevado el metal a audiencias globales sin precedentes, fusionando la agresividad técnica de sus inicios con una composición melódica magistral que ha roto todas las fronteras comerciales, consolidándolos como leyendas vivientes que siguen dominando los escenarios más grandes del mundo entero hoy.',
      imageUrl: 'metalica.jpg',
      performanceImage: 'foto3.png',
      songs: [
        'Enter Sandman',
        'Master Of Puppets',
        'For Whom The Bell Tolls',
        'One',
        'Fuel'
      ]
    },
    {
      id: 'ozzy',
      name: 'Ozzy Osbourne',
      description: 'Conocido mundialmente como el Príncipe de las Tinieblas, Ozzy es el padrino indiscutible del heavy metal, cuya carrera desde los inicios con Black Sabbath hasta su éxito en solitario ha moldeado el género. Con su voz distintiva y su carisma teatral sobre el escenario, Ozzy Osbourne ha desafiado todas las convenciones de la música oscura, creando un universo sonoro lleno de locura, misticismo y un poder electrizante que ha influenciado a cada banda de metal en las últimas décadas.',
      imageUrl: 'Ozzi-Osbourne.jpg',
      performanceImage: 'foto2.png',
      songs: [
        'No more tears',
        'Dreamer',
        'Mr. Crowley',
        'Crazy Train',
        'Hellraiser'
      ]
    }
  ];

  constructor() { }

  getGrupoRock(): RockGroup[] {
    return this.grupoRock;
  }
}