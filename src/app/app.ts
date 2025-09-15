import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProfilePictureComponent } from './profile-picture.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProfilePictureComponent],
  template: `<app-profile-picture [url]="kittenUrl"></app-profile-picture>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  kittenUrl = 'https://cataas.com/cat/says/hello';
}
