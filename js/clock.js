/* Panel clock formatter */
export function formatClock(date=new Date(),use24=false){return date.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:!use24})}
