import { Component } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { LegendsComponent } from "../legends/legends.component";
import { AboutComponent } from "../about/about.component";
import { LandComponent } from "../land/land.component";
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FooterComponent, LegendsComponent, AboutComponent, LandComponent, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent {

}
