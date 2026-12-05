/* HAnumans Decap CMS preview templates */
(function () {
  var caseCategories = {
    lighting: '照明', sustainability: '省資源', indoor: '屋内',
    outdoor: '屋外', curtain_blind: 'カーテン／ブラインド',
    door: 'ドア', garden: 'ガーデン', air_conditioning: '空調',
    weather: '気象', disaster: '災害'
  };

  var deviceCategories = {
    motion: '人感／動体', occupancy: '在室', temperature: '温度',
    humidity: '湿度', illuminance: '照度', contact: '開閉／接触',
    pressure: '圧力', atmospheric_pressure: '大気圧',
    water_leak: '水漏れ', water_level: '水位', smoke: '煙', gas: 'ガス',
    co: '一酸化炭素（CO）', co2: '二酸化炭素（CO₂）',
    air_quality: '空気質', particulate_matter: '粒子状物質（PM）',
    vibration: '振動', sound: '音', voltage: '電圧', current: '電流',
    power: '電力', energy: '電力量／エネルギー', lightning: '雷',
    microphone: 'マイク', camera: 'カメラ', light: '照明',
    switch: 'スイッチ', curtain_blind: 'カーテン／ブラインド',
    lock: 'ロック', air_conditioner: 'エアコン', fan: 'ファン',
    valve: 'バルブ', speaker: 'スピーカー', tv: 'テレビ',
    ir_transmitter: '赤外線送信機', earthquake: '地震'
  };

  var typeLabels = {
    sensor: 'センサー',
    actuator: 'アクチュエーター',
    integration: 'インテグレーション (HACS/Marketplace)',
    app: 'アプリ (Addon)'
  };

  function value(entry, path) {
    return entry.getIn(['data'].concat(path));
  }
  function array(value) {
    if (!value) return [];
    return value.toJS ? value.toJS() : (Array.isArray(value) ? value : []);
  }
  function categoryName(id) {
    var parts = String(id || '').split('.');
    return deviceCategories[parts.length > 1 ? parts[1] : parts[0]] || id;
  }
  function list(items, mapper) {
    return h('ul', {}, items.map(function (item, index) {
      return h('li', { key: index }, mapper(item));
    }));
  }
  function section(title, children) {
    return h('section', { style: { margin: '1.5rem 0' } },
      h('h2', { style: { borderBottom: '1px solid #ddd', paddingBottom: '.4rem' } }, title),
      children
    );
  }

  var CasePreview = createClass({
    render: function () {
      var entry = this.props.entry;
      var title = value(entry, ['title']) || '';
      var categories = array(value(entry, ['categories']));
      var triggerDescription = value(entry, ['trigger', 'description']) || '';\n      var contextItems = array(value(entry, ['context']));
      var triggerCategories = array(value(entry, ['trigger', 'categories']));
      var actionDescription = value(entry, ['action', 'description']) || '';
      var actionCategories = array(value(entry, ['action', 'categories']));
      var requirements = value(entry, ['requirements']);
      return h('article', { style: { fontFamily: 'sans-serif', lineHeight: 1.65, padding: '1rem', color: '#222' } },
        h('h1', {}, title),
        categories.length ? h('p', {}, categories.map(function (id) { return caseCategories[id] || id; }).join(' · ')) : null,
        section('Trigger（きっかけ）', h('div', {},
          h('p', {}, triggerDescription),
          triggerCategories.length ? list(triggerCategories, categoryName) : null
        )),
        contextItems.length ? section('Context（コンテキスト）', list(contextItems, function (item) {\n          return item.description || '';\n        })) : null,\n        section('Action（動作）', h('div', {},
          h('p', {}, actionDescription),
          actionCategories.length ? list(actionCategories, categoryName) : null
        )),
        requirements ? section('必要条件', h('p', {}, requirements)) : null,
        section('本文', this.props.widgetFor('body'))
      );
    }
  });

  var DevicePreview = createClass({
    render: function () {
      var entry = this.props.entry;
      var name = value(entry, ['name']) || '';
      var type = value(entry, ['type']) || '';
      var classId = value(entry, ['class']) || '';
      var description = value(entry, ['description']) || '';
      var integrations = array(value(entry, ['integrations_apps']));
      var references = array(value(entry, ['references']));
      return h('article', { style: { fontFamily: 'sans-serif', lineHeight: 1.65, padding: '1rem', color: '#222' } },
        h('h1', {}, name),
        h('p', {}, '種類: ' + (typeLabels[type] || type) + (classId ? '　／　クラス: ' + categoryName(classId) : '')),
        h('p', {}, description),
        integrations.length ? section('Integration / App', list(integrations, function (item) { return item.github_url; })) : null,
        references.length ? section('参考リンク', list(references, function (item) { return item.label + ' — ' + item.url; })) : null,
        section('本文', this.props.widgetFor('body'))
      );
    }
  });

  CMS.registerPreviewTemplate('cases', CasePreview);
  CMS.registerPreviewTemplate('cases', CasePreview);
  CMS.registerPreviewTemplate('devices', DevicePreview);
  CMS.registerPreviewTemplate('devices', DevicePreview);
})();
