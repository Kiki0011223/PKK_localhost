import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { HomePage } from './app/Pages/home/home.page';
import { File } from '@awesome-cordova-plugins/file/ngx';
import { FileChooser } from '@awesome-cordova-plugins/file-chooser/ngx';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    File,FileChooser,
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
