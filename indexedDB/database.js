import {DB_NAME,DB_VERSION} from './schema.js';
import {upgradeDatabase} from './migrations.js';
export function openDatabase(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,DB_VERSION);request.onupgradeneeded=()=>upgradeDatabase(request.result);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})}
