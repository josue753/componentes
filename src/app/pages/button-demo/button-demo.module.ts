import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ButtonDemoPageRoutingModule } from './button-demo-routing.module';

import { ButtonDemoPage } from './button-demo.page';
import { HeaderComponent } from '../../components/header/header.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ButtonDemoPageRoutingModule,
    HeaderComponent
  ],
  declarations: [ButtonDemoPage]
})
export class ButtonDemoPageModule {}
