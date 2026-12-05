/* HAnumans Decap CMS preview templates */
(function () {
  var caseCategories = { lighting: '照明', sustainability: '省資源', indoor: '屋内', outdoor: '屋外', curtain_blind: 'カーテン／ブラインド', door: 'ドア', garden: 'ガーデン', air_conditioning: '空調', weather: '気象', disaster: '災害' };
  var typeLabels = { sensor: 'センサー', actuator: 'アクチュエーター', integration: 'インテグレーション (HACS/Marketplace)', app: 'アプリ (Addon)' };
  function value(entry, path) { return entry.getIn(['data'].concat(path)); }
  function array(input) { if (!input) return []; return input.toJS ? input.toJS() : (Array.isArray(input) ? input : []); }
  function section(title, children) { return h('section', { style: { margin: '1.5rem 0' } }, h('h2', { style: { borderBottom: '1px solid #ddd', paddingBottom: '.4rem' } }, title), children); }
  function actionSection(entry, field, title) { var d=value(entry,[field,'description'])||''; return d ? section(title,h('p',{},d)) : null; }
  function contextSection(entry, field, title) { var items=array(value(entry,[field])); return items.length ? section(title,h('ul',{},items.map(function(x,i){return h('li',{key:i},x.description||'')}))) : null; }
  var CasePreview = createClass({ render: function () {
    var entry=this.props.entry, title=value(entry,['title'])||'', categories=array(value(entry,['categories']));
    return h('article',{style:{fontFamily:'sans-serif',lineHeight:1.65,padding:'1rem',color:'#222'}},
      h('h1',{},title),
      categories.length?h('p',{},categories.map(function(id){return caseCategories[id]||id}).join(' · ')):null,
      actionSection(entry,'trigger','Trigger（きっかけ）'),
      contextSection(entry,'context','Context（コンテキスト）'),
      actionSection(entry,'action','Action（アクション）'),
      actionSection(entry,'paired_trigger','Paired Trigger（対となるTrigger）'),
      contextSection(entry,'paired_context','Paired Context（対となるContext）'),
      actionSection(entry,'paired_action','Paired Action（対となるアクション）'),
      section('本文',this.props.widgetFor('body'))
    );
  }});
  var DevicePreview = createClass({ render: function () {
    var entry=this.props.entry,name=value(entry,['name'])||'',type=value(entry,['type'])||'',description=value(entry,['description'])||'',refs=array(value(entry,['references']));
    return h('article',{style:{fontFamily:'sans-serif',lineHeight:1.65,padding:'1rem',color:'#222'}},
      h('h1',{},name),h('p',{},'種類: '+(typeLabels[type]||type)),h('p',{},description),
      refs.length?section('参考リンク',h('ul',{},refs.map(function(x,i){return h('li',{key:i},x.label+' — '+x.url)}))):null,
      section('本文',this.props.widgetFor('body'))
    );
  }});
  CMS.registerPreviewTemplate('cases',CasePreview);
  CMS.registerPreviewTemplate('devices',DevicePreview);
})();
