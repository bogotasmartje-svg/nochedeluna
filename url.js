const url = new URL("window.location.href");
window.location.href = 'https://bogotasmartje-svg.github.io';
window.location.replace('https://cosechadeluna.one');


url.pathname = "/cosechadeluna.one";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
