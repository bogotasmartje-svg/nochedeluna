const url = new URL("window.location.href");
url.pathname = "https://cosechadeluna.one";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
