/* ZIP tanpa kompresi untuk karya sendiri. Pertahankan subfolder dan UTF-8. */
function arsipKarya(berkas) {
  const enc=new TextEncoder(), data=[], pusat=[], nama=new Set();
  const blok=n=>new DataView(new ArrayBuffer(n));
  const u16=(b,p,n)=>b.setUint16(p,n,true), u32=(b,p,n)=>b.setUint32(p,n,true);
  let pos=0,panjang=0;
  for(const [raw,t] of berkas) {
    const path=raw.replace(/\\/g,'/').replace(/^\/+/,'');
    if(/[\x00-\x1f:]/.test(path)||path.split('/').some(x=>!x||x==='..'||x==='.')||nama.has(path)) throw Error('Nama berkas ganda atau tidak aman');
    nama.add(path);
    const n=enc.encode(path), b=enc.encode(t);
    if(n.length>65535||nama.size>65535||pos+b.length+n.length+30>0xffffffff) throw Error('Arsip terlalu besar');
    let crc=-1;
    for(const byte of b) {
      crc^=byte;
      for(let j=0;j<8;j++) crc=(crc>>>1)^((crc&1)?0xedb88320:0);
    }
    const h=blok(30), c=blok(46);
    u32(h,0,0x04034b50); u16(h,4,20); u16(h,6,0x800); u16(h,12,33);
    u32(h,14,~crc); u32(h,18,b.length); u32(h,22,b.length); u16(h,26,n.length);
    u32(c,0,0x02014b50); u16(c,4,20);
    new Uint8Array(c.buffer,6,26).set(new Uint8Array(h.buffer,4));
    u32(c,42,pos);
    data.push(h,n,b); pusat.push(c,n);
    pos+=30+n.length+b.length;
    panjang+=46+n.length;
  }
  const akhir=blok(22);
  u32(akhir,0,0x06054b50);
  u16(akhir,8,nama.size); u16(akhir,10,nama.size); u32(akhir,12,panjang); u32(akhir,16,pos);
  return new Blob([...data,...pusat,akhir],{type:'application/zip'});
}
