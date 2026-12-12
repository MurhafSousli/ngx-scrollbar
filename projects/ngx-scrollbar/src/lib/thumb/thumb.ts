import { Component } from '@angular/core';
import { ThumbAdapter } from './thumb-adapter';

@Component({
  selector: 'scrollbar-thumb-y',
  template: '',
  styleUrls: ['./thumb.scss', './thumb-y.scss'],
  providers: [{ provide: ThumbAdapter, useExisting: ThumbYComponent }]
})
export class ThumbYComponent extends ThumbAdapter {
}

@Component({
  selector: 'scrollbar-thumb-x',
  template: '',
  styleUrls: ['./thumb.scss', './thumb-x.scss'],
  providers: [{ provide: ThumbAdapter, useExisting: ThumbXComponent }]
})
export class ThumbXComponent extends ThumbAdapter {
}
