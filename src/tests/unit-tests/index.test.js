import { expect } from 'chai';
import { SpyneApp, SpyneAppProperties } from 'spyne';

describe('the application', function () {
  it('should initialize SpyneJS', function () {
    SpyneApp.init({ debug: false });

    expect(SpyneAppProperties.initialized).to.be.true;
  });
});
