'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const appKey = '1a'.repeat(16);
const keyName = 'trello-task-matrix-public-api-key';

function connector(search, saved = '') {
  const location = new URL('https://example.test/compass/index.html' + search);
  const localStorage = {getItem: name => name === keyName ? saved : null};
  let capabilities, options;
  const window = {TrelloPowerUp: {initialize: (c, o) => { capabilities = c; options = o; }}};
  const ctx = vm.createContext({window, localStorage, location, URL, URLSearchParams, navigator:{language:'en'}});
  for (const name of ['locale.js', 'trello-data.js', 'connector.js']) {
    vm.runInContext(fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8'), ctx);
  }
  return {capabilities, options};
}

test('Directory connector passes only the public key and respects hidden dashboard', async () => {
  const {capabilities:c, options} = connector('?panel=hidden&appKey=' + appKey + '&token=ignore#ignore', 'b'.repeat(32));
  assert.equal(options.appName,'Task Compass');
  assert.equal(options.appAuthor,'Javier Monreal-Trigo');
  assert.equal(options.appKey,appKey);
  const t = {getContext:()=>({locale:'es'}), modal: o=>o, getRestApi:()=>({isAuthorized: async()=>true})};
  const buttons = c['board-buttons'](t);
  assert.equal(buttons.length,1);
  assert.equal(buttons[0].text,'Task Compass');
  const matrix = buttons[0].callback(t);
  assert.equal(matrix.title, 'Task Compass');
  assert.equal(matrix.url, './matrix.html?v=directory-1&appKey=' + appKey);
  assert.equal(c['show-authorization'](t).url, matrix.url);
  assert.equal(c['show-settings'](t).url, matrix.url + '&settings=1');
  assert.equal((await c['authorization-status'](t)).authorized,true);
  assert.equal((await c['authorization-status']({})).authorized,false);
});

test('Fresh install and legacy configuration work independently', async () => {
  const {capabilities:c, options} = connector('?appKey=bad');
  assert.equal(options.appKey,undefined);
  assert.equal((await c['authorization-status']({})).authorized,false);
  assert.equal(connector('',appKey).options.appKey,appKey);
  const t = {getContext:()=>({locale:'en'}),boardBar:o=>o};
  const bar = connector('?appKey='+appKey).capabilities['board-buttons'](t)[1].callback(t);
  assert.equal(bar.url,'./dashboard.html?v=directory-1&appKey='+appKey);
});
