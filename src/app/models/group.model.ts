//Interfaz creada para guardar los grupos de rock usados en la web
export interface RockGroup {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  performanceImage: string;
  songs: string[];
}