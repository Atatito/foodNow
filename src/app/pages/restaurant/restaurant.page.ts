import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonSearchbar, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonList, IonImg, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonIcon, IonRow, IonGrid, IonCol, IonToggle, IonChip, IonItemSliding, IonItemOptions, IonItemOption, IonNote, IonButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { MenuService } from '../../services/menu.service';
import { bicycle, leaf, star, time } from 'ionicons/icons';
import { Restaurant } from '../../models/restaurant.model';

@Component({
  imports: [IonButton, IonNote, IonItemOption, IonItemOptions, IonItemSliding, IonSearchbar, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonList, IonImg, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonIcon, IonRow, IonGrid, IonCol, IonToggle, IonChip],
  selector: 'app-restaurant',
  styleUrl: './restaurant.page.scss',
  templateUrl: './restaurant.page.html',
})
export class RestaurantPage {


    constructor(private menuService: MenuService) {
      addIcons({ star,time,bicycle, leaf });
    }

    restaurant: Restaurant = {} as Restaurant;
    
    ngOnInit() {
  
      this.restaurant = this.menuService.getRestaurant(1) as Restaurant;
      
    }

}
   