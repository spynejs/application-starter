import { ViewStream } from 'spyne';
import { HelloWorld } from 'components/hello-world.js';

export class AppView extends ViewStream {
  constructor(props = {}) {
    props.tagName = 'main';
    props.id = 'app';
    props.class = 'hello-world';
    super(props);
  }

  onRendered() {
    this.appendView(new HelloWorld());
  }
}
