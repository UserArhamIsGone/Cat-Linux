/* Virtual file manager view model */
export const defaultFolders=['Desktop','Documents','Downloads','Pictures'];export function listFolder(folder){return folder==='/'?defaultFolders.map(name=>({name,type:'directory'})):[]}
