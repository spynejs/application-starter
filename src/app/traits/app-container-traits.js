import { SpyneTrait } from 'spyne';
import { HelloWorldView } from 'components/hello-world-view.js';

export class AppContainerTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'app$';
    super(context, traitPrefix);
  }

  // Runs with the view as its context: `this` is the AppContainer.
  static app$OnHelloWorldResponse(e) {
    this.appendView(new HelloWorldView({ data: e.payload }));
  }
}
