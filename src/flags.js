const isEnabled = (flag) => process.env[flag] === '1';

module.exports = { isEnabled };
