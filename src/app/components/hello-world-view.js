import { ViewStream } from 'spyne';
import HelloWorldTmpl from 'components/templates/hello-world.tmpl.html';

export class HelloWorldView extends ViewStream {
  constructor(props = {}) {
    props.id = 'hello-world';
    props.template = HelloWorldTmpl;
    super(props);
  }
}
