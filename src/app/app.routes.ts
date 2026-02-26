import { Routes } from '@angular/router';
import { Exemplo1Component } from './components/exemplo1/exemplo1.component';   
import { Exemplo2Component } from './components/exemplo2/exemplo2.component';
import { Exemplo3Component } from './components/exemplo3/exemplo3.component';

export const routes: Routes = [
    {path: 'exemplo1', component: Exemplo1Component},
    {path: 'exemplo2', component: Exemplo2Component},
    {path: 'exemplo3', component: Exemplo3Component},
];