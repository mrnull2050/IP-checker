const express = require('express');
const net = require('net');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ساده‌ترین ولیدیشن IPv4
function isValidIP(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d{1,3}$/.test(p)) return false;
    const n = Number(p);
    return n >= 0 && n <= 255;
  });
}

function isValidPort(port) {
  const n = Number(port);
  return Number.isInteger(n) && n > 0 && n <= 65535;
}

// تلاش برای برقراری اتصال TCP با تایم‌اوت
function checkConnection(ip, port, timeoutMs = 3000) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;

    const finish = (result) => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(result);
    };

    socket.setTimeout(timeoutMs);

    socket.once('connect', () => finish({ online: true }));
    socket.once('timeout', () => finish({ online: false, reason: 'timeout' }));
    socket.once('error', (err) => finish({ online: false, reason: err.code || 'error' }));

    socket.connect(port, ip);
  });
}

app.get('/api/check', async (req, res) => {
  const { ip, port } = req.query;

  if (!ip || !port) {
    return res.status(400).json({ error: 'ip و port الزامی هستند' });
  }
  if (!isValidIP(ip)) {
    return res.status(400).json({ error: 'فرمت IP معتبر نیست' });
  }
  if (!isValidPort(port)) {
    return res.status(400).json({ error: 'شماره پورت معتبر نیست (1 تا 65535)' });
  }

  const result = await checkConnection(ip, Number(port));
  res.json({
    ip,
    port: Number(port),
    online: result.online,
    reason: result.reason || null,
    checkedAt: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`IP Checker server running on port ${PORT}`);
});
