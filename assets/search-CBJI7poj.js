function a(e){return e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}function t(e,r){return r.every(n=>e.includes(n))}export{t as m,a as n};
