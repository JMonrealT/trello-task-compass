'use strict';

const options = new URLSearchParams(location.search);
const showDashboardButton = options.get('panel') !== 'hidden';
const appKey = MatrixTrelloData.publicKey();

function viewUrl(file, settings = false) {
  const params = new URLSearchParams({v: 'directory-1'});
  // Only propagate the public app identifier. Never forward the connector URL or fragment.
  if (MatrixTrelloData.connectorKey) params.set('appKey', MatrixTrelloData.connectorKey);
  if (settings) params.set('settings', '1');
  return './' + file + '?' + params;
}

function openMatrix(t, settings = false) {
  return t.modal({
    url: viewUrl('matrix.html', settings),
    title: 'Task Compass',
    fullscreen: true,
  });
}

window.TrelloPowerUp.initialize({
  'authorization-status': async function (t) {
    if (!appKey) return {authorized: false};
    try {
      return {authorized: Boolean(await t.getRestApi().isAuthorized())};
    } catch {
      return {authorized: false};
    }
  },
  'show-authorization': t => openMatrix(t),
  'show-settings': t => openMatrix(t, true),
  'board-buttons': function (t) {
    const lang = MatrixLocale.language(t.getContext().locale || navigator.language);
    const icon = {dark: new URL('matrix-light.svg?v=compass', location.href).href,
                  light: new URL('matrix-dark.svg?v=compass', location.href).href};
    const buttons = [{
      text: 'Task Compass',
      icon,
      callback: t => openMatrix(t),
    }];
    if (!showDashboardButton) return buttons;
    buttons.push({
      text: MatrixLocale.translate(lang, 'Panel de control'),
      icon,
      callback: function (t) {
        return t.boardBar({
          url: viewUrl('dashboard.html'),
          title: MatrixLocale.translate(lang, 'Panel de control'),
          height: 170,
          resizable: true,
        });
      }
    });
    return buttons;
  }
}, appKey ? MatrixTrelloData.iframeOptions(appKey) : {});
