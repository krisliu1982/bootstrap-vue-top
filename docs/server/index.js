export default {
  async fetch(request, env) {
    const cf = request.cf || {};
    console.log(JSON.stringify({
      message: "req",
      path: new URL(request.url).pathname,
      country: cf.country,
      region: cf.region,
      regionCode: cf.regionCode,
      city: cf.city,
      asn: cf.asn,
      colo: cf.colo
    }));
    return env.ASSETS.fetch(request);
  }
};
