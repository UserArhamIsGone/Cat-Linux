/* Cat Linux application bootstrap */
import {initDesktop} from './desktop.js';
import {initWindowManager} from './window-manager.js';
import {initSettings} from './settings.js';
export function startCatLinux(){initWindowManager();initSettings();initDesktop();document.documentElement.dataset.catlinux='ready';}
startCatLinux();
