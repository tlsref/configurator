import normalizever from './normalizever.js';
import semverLte from 'semver/functions/lte.js';

export default (minimumver, curver) => {
  const min = normalizever(minimumver);
  const ver = normalizever(curver);
  return semverLte(min, ver, { includePrerelease: true, loose: true });
};
