import {test} from 'node:test';
import assert from 'node:assert/strict';
import {markdownAction,markdownTableFromTSV} from '../../packages/markdown-editor/dist/index.js';

test('underline toggles without losing selected text',()=>{
 const applied=markdownAction('before word after',7,11,'underline');
 assert.equal(applied.text,'before <u>word</u> after');
 assert.equal(applied.text.slice(applied.from,applied.to),'word');
 assert.equal(markdownAction(applied.text,applied.from,applied.to,'underline').text,'before word after');
});
test('spoiler preserves multiline selection inside a renderable details block',()=>{
 const source='**first**\n\nsecond';
 const result=markdownAction(source,0,source.length,'spoiler');
 assert.equal(result.text,'<details>\n<summary>Spoiler</summary>\n\n'+source+'\n\n</details>');
 assert.equal(result.text.slice(result.from,result.to),source);
});
test('code fences exceed selected backticks and link action selects destination',()=>{
 const result=markdownAction('```literal```',0,13,'codeblock');
 assert.ok(result.text.startsWith('````\n'));
 assert.equal(result.text.slice(result.from,result.to),'```literal```');
 const link=markdownAction('Example',0,7,'link');
 assert.equal(link.text,'[Example](https://)');
 assert.equal(link.text.slice(link.from,link.to),'https://');
});
test('tabular paste escapes pipes and pads short rows',()=>{
 assert.equal(markdownTableFromTSV('A\tB\nfoo|bar\tvalue\nlast'),'| A | B |\n| --- | --- |\n| foo\\|bar | value |\n| last |  |');
});
