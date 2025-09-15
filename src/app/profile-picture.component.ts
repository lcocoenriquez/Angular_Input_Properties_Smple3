import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-profile-picture',
  standalone: true,
  template: `<img [src]="url()" alt="foto de perfil" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePictureComponent {
  url = input.required<string>();
}
