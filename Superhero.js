const l = require("logicjs");


let Heroe    = l.lvar();
let Aliado   = l.lvar();
let Enemigo  = l.lvar();
let Mentor   = l.lvar();


function esAliado(x, y) {
  return l.or(
    l.and(l.eq(x, "Batman"),       l.eq(y, "Robin")),
    l.and(l.eq(x, "Iron Man"),     l.eq(y, "Spider-Man")),
    l.and(l.eq("Wonder Woman", x), l.eq("Superman", y))
  );
}

function esEnemigo(x, y) {
  return l.or(
    l.and(l.eq(x, "Batman"),     l.eq(y, "Joker")),
    l.and(l.eq(x, "Spider-Man"), l.eq(y, "Green Goblin")),
    l.and(l.eq(x, "Superman"),   l.eq(y, "Lex Luthor"))
  );
}

function esMentor(x, y) {
  return l.or(
    l.and(l.eq(x, "Batman"),   l.eq(y, "Robin")),
    l.and(l.eq(x, "Iron Man"), l.eq(y, "Spider-Man"))
  );
}

// CONSULTAS
console.log("Aliados de Batman:");
let r1 = l.run(esAliado("Batman", Aliado));
console.log(r1.map(s => l.value(Aliado, s)));

console.log("\nEnemigos de Superman:");
let r2 = l.run(esEnemigo("Superman", Enemigo));
console.log(r2.map(s => l.value(Enemigo, s)));

console.log("\n¿Quién es mentor de Spider-Man?");
let r3 = l.run(esMentor(Mentor, "Spider-Man"));
console.log(r3.map(s => l.value(Mentor, s)));

console.log("\nTodos los pares héroe–aliado:");
let r4 = l.run(esAliado(Heroe, Aliado));
console.log(r4.map(s => [l.value(Heroe, s), l.value(Aliado, s)]));
