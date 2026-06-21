const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster0.w404b7d.mongodb.net",
  (err, records) => {
    console.log(err);
    console.log(records);
  }
);