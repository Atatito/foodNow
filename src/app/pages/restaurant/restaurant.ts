import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonSearchbar, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonList, IonImg, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonIcon, IonRow, IonGrid, IonCol, IonToggle, IonChip } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { MenuService } from '../../services/menu.service';
import { bicycle, star, time } from 'ionicons/icons';

@Component({
  imports: [IonSearchbar, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonList, IonImg, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonIcon, IonRow, IonGrid, IonCol, IonToggle, IonChip],
  selector: 'app-restaurant',
  styleUrl: './restaurant.scss',
  templateUrl: './restaurant.html',
})
export class Restaurant {
      constructor(private menuService: MenuService) {
        addIcons({ star,time,bicycle });
      }
      restaurant: Restaurant =  this.menuService.getRestaurant(1); // Initialize restaurant property
 ngOnInit() {
  
      this.restaurant=this.menuService.getRestaurant(1);//
      
    }

}
   