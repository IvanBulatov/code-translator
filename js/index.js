let answerNode = document.querySelector(`#answer`);
let checkNode = document.querySelector(`#check`);
let resultNode = document.querySelector(`#result`);

// кнопки с буквами
let a = document.querySelector(`#a`);
let b = document.querySelector(`#b`);
let c = document.querySelector(`#c`);
let d = document.querySelector(`#d`);
let e = document.querySelector(`#e`);
let f = document.querySelector(`#f`);
let g = document.querySelector(`#g`);
let h = document.querySelector(`#h`);
let i = document.querySelector(`#i`);
let j = document.querySelector(`#j`);
let k = document.querySelector(`#k`);
let l = document.querySelector(`#l`);
let m = document.querySelector(`#m`);
let n = document.querySelector(`#n`);
let o = document.querySelector(`#o`);
let p = document.querySelector(`#p`);
let q = document.querySelector(`#q`);
let r = document.querySelector(`#r`);
let s = document.querySelector(`#s`);
let t = document.querySelector(`#t`);
let u = document.querySelector(`#u`);
let v = document.querySelector(`#v`);
let w = document.querySelector(`#w`);
let x = document.querySelector(`#x`);
let y = document.querySelector(`#y`);
let z = document.querySelector(`#z`);


let count = 0;
// Клик по кнопке проверить
checkNode.addEventListener(`click`, function () {
    count++;
    if (count <= 3) {
        if (answerNode.innerHTML == `cat`) {
            resultNode.innerHTML = `Угадал!`
        } else {
            resultNode.innerHTML = `Не угадал ;(`
        }
        a.classList.remove(`disabled`)
        b.classList.remove(`disabled`)
        c.classList.remove(`disabled`)
        t.classList.remove(`disabled`)
        answerNode.innerHTML = ``;
    } else {
        resultNode.innerHTML = `Попытки закончились`
        a.classList.add(`disabled`)
        b.classList.add(`disabled`)
        c.classList.add(`disabled`)
        t.classList.add(`disabled`)
        checkNode.classList.add(`disabled`)
    }
});

// Клик по кнопкам с буквами
a.addEventListener(`click`, function () {
    answerNode.innerHTML += `a`;
    a.classList.add(`disabled`)
});
b.addEventListener(`click`, function () {
    answerNode.innerHTML += `b`;
    b.classList.add(`disabled`)

});
c.addEventListener(`click`, function () {
    answerNode.innerHTML += `c`;
    c.classList.add(`disabled`)

});
d.addEventListener(`click`, function () { });
e.addEventListener(`click`, function () { });
f.addEventListener(`click`, function () { });
g.addEventListener(`click`, function () { });
h.addEventListener(`click`, function () { });
i.addEventListener(`click`, function () { });
j.addEventListener(`click`, function () { });
k.addEventListener(`click`, function () { });
l.addEventListener(`click`, function () { });
m.addEventListener(`click`, function () { });
n.addEventListener(`click`, function () { });
o.addEventListener(`click`, function () { });
p.addEventListener(`click`, function () { });
q.addEventListener(`click`, function () { });
r.addEventListener(`click`, function () { });
s.addEventListener(`click`, function () { });
t.addEventListener(`click`, function () {
    answerNode.innerHTML += `t`;
    t.classList.add(`disabled`)

});
u.addEventListener(`click`, function () { });
v.addEventListener(`click`, function () { });
w.addEventListener(`click`, function () { });
x.addEventListener(`click`, function () { });
y.addEventListener(`click`, function () { });
z.addEventListener(`click`, function () { });
