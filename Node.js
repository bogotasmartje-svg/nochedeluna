const https = require('https');
const fs = require('fs');

const opciones = {
  key: fs.readFileSync('https://github.com/bogotasmartje-svg/nochedeluna/settings/secrets/actions/API_KEY'),
  cert: fs.readFileSync('https://github.com/bogotasmartje-svg/nochedeluna/settings/secrets/actions/API_CRT')
  // Si usas un archivo .pfx:
  // pfx: fs.readFileSync('ruta/a/tu-certificado.pfx'),
  // passphrase: 'tu_contraseña_del_certificado'
};

https.createServer(opciones, (req, res) => {
  res.writeHead(200);
  res.end('Conexión segura establecida');
}).listen(443);
