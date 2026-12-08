/* HAnumans Decap CMS publish notification */
(function () {
  var params = new URLSearchParams(window.location.search);
  var lang = params.get('lang') === 'ja' ? 'ja' : 'en';

  var messages = {
    ja: {
      device: 'GitHub Actionsによるデバイスの作成・サイト更新を開始しました。\n処理が完了した頃にブラウザを再読み込みして、反映を確認してください。',
      case: 'GitHub Actionsによる事例の作成・サイト更新を開始しました。\n処理が完了した頃にブラウザを再読み込みして、反映を確認してください。',
      generic: 'GitHub Actionsによるサイト更新を開始しました。\n処理が完了した頃にブラウザを再読み込みして、反映を確認してください。'
    },
    en: {
      device: 'GitHub Actions has started processing the device and updating the site.\nReload your browser after the workflow has had time to finish to check the result.',
      case: 'GitHub Actions has started processing the use case and updating the site.\nReload your browser after the workflow has had time to finish to check the result.',
      generic: 'GitHub Actions has started updating the site.\nReload your browser after the workflow has had time to finish to check the result.'
    }
  };

  function getCollection(entry) {
    if (!entry || typeof entry.get !== 'function') return '';
    var collection = entry.get('collection');
    if (collection && typeof collection === 'string') return collection;
    var path = entry.get('path');
    if (typeof path === 'string') {
      if (path.indexOf('content/devices/') === 0) return 'devices';
      if (path.indexOf('content/cases/') === 0) return 'cases';
    }
    return '';
  }

  if (!window.CMS || typeof window.CMS.registerEventListener !== 'function') {
    console.error('HAnumans: Decap CMS event listener API is unavailable.');
    return;
  }

  window.CMS.registerEventListener({
    name: 'postPublish',
    handler: function (event) {
      var collection = getCollection(event && event.entry);
      var key = collection === 'devices' ? 'device' : collection === 'cases' ? 'case' : 'generic';
      window.alert(messages[lang][key]);
    }
  });
})();
