if (typeof window !== 'undefined') {
    require('./bundle.min.js');
}

module.exports = {
    hivewrite: typeof window !== 'undefined' ? window.hivewrite : null
};
