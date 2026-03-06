const debugEnabled = !!process.env.DEBUG;

const info = (msg) => console.log(`[INFO] ${msg}`);
const error = (msg) => console.error(`[ERROR] ${msg}`);
const debug = (msg) => { if (debugEnabled) console.debug(`[DEBUG] ${msg}`); };

module.exports = { info, error, debug };
