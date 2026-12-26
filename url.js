const url = new URL(window.location.href);
url.pathname = "/nuevo-nombre";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());


