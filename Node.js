const https = require('https');
const fs = require('fs');

const opciones = {
  key: fs.readFileSync('ruta/a/tu-clave-privada.key'),
  cert: fs.readFileSync('ruta/a/tu-certificado.crt')
  // Si usas un archivo .pfx:
  // pfx: fs.readFileSync('ruta/a/tu-certificado.pfx'),
  // passphrase: 'tu_contraseña_del_certificado'
};

https.createServer(opciones, (req, res) => {
  res.writeHead(200);
  res.end('Conexión segura establecida');
}).listen(443);
