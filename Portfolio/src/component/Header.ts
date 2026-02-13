// import { Component, inject } from "@angular/core";
// import { Route } from "@angular/router";
// import {NavigationService} from '../service/Navigation';

// @Component({
//   selector: "app-navbar",
//   template: `
//     <nav aria-label="Main navigation">
//       <ul>
//         @for (route of routes; track $index) {
//           <li>
//             <a routerLink="{{ route.path }}">{{ route.data?.['title'] }}</a>
//           </li>
//         }
//       </ul>
//     </nav>`
// })
// export class NavbarComponent {
//   private navigation = inject(NavigationService);

//   routes: Route[] = [];

//   ngOnInit(): void {
//     this.routes = this.getRoutes();
//   }

//   private getRoutes(): Route[] {
//     return this.navigation.getNavigationRoutes();
//   }
// }