let url = new URL('https://bogotasmartje-svg.github.io/nuevo-nombre?vista=resumen');
let params = new URLSearchParams(url.search.slice(1));

//Add another parameter.
params.set('par', 5);
console.log(params.toString());
