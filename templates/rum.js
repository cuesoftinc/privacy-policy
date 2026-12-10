(function () {
  var element = document.getElementById('dd-rum-config');
  var config;
  try {
    config = JSON.parse(element.textContent);
  } catch (e) {
    return;
  }
  // The live host only: previews, localhost and mirrors report nothing.
  if (!window.DD_RUM || location.hostname !== config.host) return;
  window.DD_RUM.init({
    applicationId: config.applicationId,
    clientToken: config.clientToken,
    site: config.site,
    service: config.service,
    env: 'production',
    version: config.version,
    sessionSampleRate: 100,
    sessionReplaySampleRate: 0,
    trackResources: true,
    trackUserInteractions: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask-user-input',
    // A CSP report against a policy this static page never sent (Cloudflare injects one reporting to csp-reporting.cloud*) is not ours.
    beforeSend: function (event) {
      var error = event.type === 'error' ? event.error : undefined;
      if (!error || !/^csp_violation:/.test(error.message || '')) return true;
      if (error.csp && error.csp.disposition === 'report') return false;
      return !/report-(?:uri|to)\s+(?:https?:)?(?:\/\/)?csp-reporting\.cloud/i.test(
        (error.stack || '') + ' ' + (error.message || ''),
      );
    },
  });
})();
