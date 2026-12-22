import {openDatabase} from './database.js';export async function clearAppCache(){const db=await openDatabase();const tx=db.transaction('cache','readwrite');tx.objectStore('cache').clear();}
