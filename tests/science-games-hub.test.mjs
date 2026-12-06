import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readdirSync} from 'node:fs';
import {games} from '../Games/catalogue.mjs';

test('science games are unique and retain local playable URLs', ()=>{
  for(const key of ['id','path']) assert.equal(new Set(games.map(game=>game[key])).size,games.length,key);
  for(const game of games){
    assert.match(game.id,/^[a-z][a-z0-9-]+$/);
    assert.ok(game.name && game.group);
    assert.match(game.path,/^(?:Games|TeacherSims|BioSims|ChemSims|EarthSims|PhySims|BrainBreak)(?:\/[A-Za-z0-9_]+)+\/$/);
    assert.ok(existsSync(new URL('../'+game.path+'index.html',import.meta.url)),game.path);
  }
});

test('all standalone Stage 6 editions are represented',()=>{
  for(const family of ['HSCConnections','HSCWordMatch','Stage6ChainReaction','Jeopardy']){
    for(const dir of readdirSync(new URL('../Games/'+family+'/',import.meta.url),{withFileTypes:true})){
      if(dir.isDirectory()) assert.ok(games.some(game=>game.path===`Games/${family}/${dir.name}/`),dir.name);
    }
  }
});
