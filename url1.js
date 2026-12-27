let url = new URL('https://bogotasmartje-svg.github.io/nochedeluna/fo=4&bar=6');
let params = new URLSearchParams(url.search.slice(1));

//Add another parameter.
params.set('par', 5);
console.log(params.toString());
