(function () {
  'use strict';

  var form = document.getElementById('request-form');
  var titleInput = document.getElementById('title');
  var ownerInput = document.getElementById('owner');
  var statusSelect = document.getElementById('status');
  var titleError = document.getElementById('title-error');
  var result = document.getElementById('result');
  var countEl = document.getElementById('count');
  var listEl = document.getElementById('list');
  var emptyEl = document.getElementById('empty');

  var STORAGE_KEY = 'request-board-v1';
  var SAVE_FAIL = '저장하지 못했습니다. 다시 시도하세요.';
  var STATUSES = ['대기', '진행', '완료'];

  // 조각 3: 저장과 불러오기. 성공하면 true.
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
      return true;
    } catch (err) {
      return false;
    }
  }

  // 읽지 못하거나 값이 깨져 있으면 ok:false와 빈 목록을 돌려준다.
  function load() {
    var raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return { ok: false, items: [] };
    }
    if (raw === null) { return { ok: true, items: [] }; }
    try {
      var data = JSON.parse(raw);
      if (!Array.isArray(data)) { return { ok: false, items: [] }; }
      var items = data.filter(function (r) {
        return r && typeof r.id === 'string' && typeof r.title === 'string' &&
          r.title !== '' && typeof r.owner === 'string' &&
          STATUSES.indexOf(r.status) !== -1 && typeof r.createdAt === 'string';
      });
      return { ok: items.length === data.length, items: items };
    } catch (err) {
      return { ok: false, items: [] };
    }
  }

  var loaded = load();
  var requests = loaded.items;
  var seq = 0;

  function newId() {
    seq += 1;
    return Date.now().toString(36) + '-' + seq;
  }

  function render() {
    listEl.textContent = '';
    requests.forEach(function (r) {
      var li = document.createElement('li');
      li.className = 'card';
      li.setAttribute('data-id', r.id);

      var t = document.createElement('p');
      t.className = 'card-title';
      t.textContent = r.title;

      var m = document.createElement('p');
      m.className = 'card-meta';
      m.appendChild(document.createTextNode((r.owner || '미지정') + ' · '));

      var sel = document.createElement('select');
      sel.className = 'card-status';
      sel.setAttribute('aria-label', '상태 변경: ' + r.title);
      ['대기', '진행', '완료'].forEach(function (name) {
        var opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        if (name === r.status) { opt.selected = true; }
        sel.appendChild(opt);
      });
      m.appendChild(sel);

      li.appendChild(t);
      li.appendChild(m);
      listEl.appendChild(li);
    });
    countEl.textContent = '요청 ' + requests.length + '건';
    emptyEl.hidden = requests.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var title = titleInput.value.trim();

    if (title === '') {
      titleError.textContent = '요청 제목을 입력하세요.';
      titleInput.setAttribute('aria-invalid', 'true');
      result.textContent = '';
      titleInput.focus();
      return;
    }
    if (title.length > 80) {
      title = title.slice(0, 80);
    }

    titleError.textContent = '';
    titleInput.removeAttribute('aria-invalid');

    requests.unshift({
      id: newId(),
      title: title,
      owner: ownerInput.value.trim(),
      status: statusSelect.value,
      createdAt: new Date().toISOString()
    });

    if (!save()) {
      requests.shift();
      result.textContent = SAVE_FAIL;
      return;
    }

    render();
    result.textContent = '요청을 등록했습니다.';
    titleInput.value = '';
    ownerInput.value = '';
    statusSelect.value = '대기';
    titleInput.focus();
  });

  // 조각 2: 상태 변경. id로 해당 항목 하나만 찾아 바꾼다.
  listEl.addEventListener('change', function (e) {
    var sel = e.target;
    if (!sel.classList || !sel.classList.contains('card-status')) { return; }
    var card = sel.closest('li');
    var id = card && card.getAttribute('data-id');
    for (var i = 0; i < requests.length; i++) {
      if (requests[i].id === id) {
        var previous = requests[i].status;
        requests[i].status = sel.value;
        if (save()) {
          result.textContent = '';
        } else {
          requests[i].status = previous;
          sel.value = previous;
          result.textContent = SAVE_FAIL;
        }
        break;
      }
    }
  });

  render();
  if (!loaded.ok) { result.textContent = SAVE_FAIL; }
})();
