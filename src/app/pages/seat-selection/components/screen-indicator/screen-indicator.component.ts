import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-screen-indicator',
  templateUrl: './screen-indicator.component.html',
  styleUrls: ['./screen-indicator.component.css'],
   changeDetection: ChangeDetectionStrategy.OnPush,
   standalone: true
})

export class ScreenIndicatorComponent {
  @Input() label: string = 'Screen This Way';
}
