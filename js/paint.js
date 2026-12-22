/* Lightweight paint canvas setup */
export function setupPaint(canvas){const ctx=canvas?.getContext('2d');if(!ctx)return null;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);return ctx}
