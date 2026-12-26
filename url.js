const url = new URL("https://bogotasmartje-svg.github.io");
url.pathname = "https://cosechadeluna.one";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
