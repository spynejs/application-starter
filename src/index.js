import './scss/main.scss';
import { SpyneApp, ChannelFetch } from 'spyne';
import HelloWorldURL from 'data/hello-world.json';
import { AppContainer } from './app/app-container.js';

const config = {
  // On while you develop (`npm start`), off in a build (`npm run build`).
  // Debug mode checks every view and every channel payload as the app runs
  // and names them in the console, which a visitor's browser should not do.
  debug: process.env.NODE_ENV === 'development',
  strict: false,
};

SpyneApp.init(config);

// Channels are registered here, once, when the application starts.
SpyneApp.registerChannel(
  new ChannelFetch('CHANNEL_HELLO_WORLD', { url: HelloWorldURL }),
);

if (process.env.NODE_ENV === 'development') {
  import('./dev-tools.js');
}

new AppContainer().prependToDom(document.querySelector('body'));
