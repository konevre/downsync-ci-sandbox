const { isEnabled } = require('./flags');
const { REPORT_CACHE } = require('./cache');

function buildReport(rows) {
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  return {
    total,
    streaming: isEnabled('PIXEL_STREAMING'),
    modeledScope: isEnabled('MODELED_SCOPE'),
    cacheRevision: REPORT_CACHE.revision,
  };
}

module.exports = { buildReport };
