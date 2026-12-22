/* Desktop preferences */
const defaults={wallpaper:'blue',sound:false,clock24:false};let current={...defaults};export function getSettings(){return {...current}}export function setSetting(key,value){if(!(key in defaults))throw new Error('Unknown setting');current[key]=value;return getSettings()}export function initSettings(){document.documentElement.dataset.wallpaper=current.wallpaper}
