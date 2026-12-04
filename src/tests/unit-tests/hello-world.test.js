import { expect } from 'chai';
import { SpyneApp } from 'spyne';
import { HelloWorldView } from 'components/hello-world-view.js';
import { AppContainerTraits } from 'traits/app-container-traits.js';

// The hello-world example: a view that draws the data it is given, and the
// trait method that adds that view when the data arrives.

const data = {
  msg: 'Hello World',
  img: 'imgs/noun-robot.png',
  desc: 'This is a SpyneJS application.',
};

describe('the hello-world example', function () {
  // A template is drawn through the app's sanitizer, which the app sets up as
  // it starts.
  before(function () {
    SpyneApp.init({ debug: false });
  });

  describe('HelloWorldView', function () {
    it('should draw its data into its template', function () {
      const view = new HelloWorldView({ data });
      view.appendToDom(document.body);

      const el = document.querySelector('#hello-world');

      expect(el.querySelector('h2').textContent).to.eq('Hello World');
      expect(el.querySelector('p').textContent).to.eq(
        'This is a SpyneJS application.',
      );
      expect(el.querySelector('img').getAttribute('src')).to.contain(
        'noun-robot.png',
      );

      view.disposeViewStream();
    });

    it('should leave the page when it is disposed', function () {
      const view = new HelloWorldView({ data });
      view.appendToDom(document.body);
      view.disposeViewStream();

      expect(document.querySelector('#hello-world')).to.eq(null);
    });
  });

  describe('AppContainerTraits', function () {
    it('should add a HelloWorldView holding the fetched data', function () {
      // A trait method is static and runs with the view as its context, so a
      // test can stand in for the view with a plain object.
      const added = [];
      const container = { appendView: (child) => added.push(child) };

      AppContainerTraits.app$OnHelloWorldResponse.call(container, {
        payload: data,
      });

      expect(added.length).to.eq(1);
      expect(added[0]).to.be.instanceOf(HelloWorldView);
      expect(added[0].props.data).to.deep.eq(data);
    });
  });
});
