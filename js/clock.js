/* Locale-independent panel clock formatter.
   12-hour time uses 1–12 without a leading zero; 24-hour time uses 00–23. */
export function formatClock(date=new Date(),use24=false,showSeconds=false){
 const pad=value=>String(value).padStart(2,'0');
 const minutes=pad(date.getMinutes());
 const seconds=showSeconds?':'+pad(date.getSeconds()):'';
 if(use24)return pad(date.getHours())+':'+minutes+seconds;
 const hour=date.getHours()%12||12;
 return hour+':'+minutes+seconds+' '+(date.getHours()>=12?'PM':'AM');
}
