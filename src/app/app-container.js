import { ViewStream } from 'spyne';
import { AppContainerTraits } from 'traits/app-container-traits.js';

export class AppContainer extends ViewStream {
  constructor(props = {}) {
    props.tagName = 'main';
    props.id = 'app';
    props.class = 'hello-world';
    props.channels = ['CHANNEL_HELLO_WORLD'];
    props.traits = [AppContainerTraits];
    super(props);
  }

  addActionListeners() {
    return [['CHANNEL_HELLO_WORLD_RESPONSE_EVENT', 'app$OnHelloWorldResponse']];
  }
}
