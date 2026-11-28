const knopkiVkladok = document.querySelectorAll('.btn-vkladka');
const moduli = document.querySelectorAll('main > section');
knopkiVkladok.forEach(knopka => {
    knopka.addEventListener('click', function() {
        const idModulya = this.getAttribute('data-tab');
        knopkiVkladok.forEach(k => k.classList.remove('aktivnaya'));
        moduli.forEach(m => m.classList.remove('aktivnyy-modul'));
        this.classList.add('aktivnaya');
        document.getElementById(idModulya).classList.add('aktivnyy-modul');
        if (idModulya === 'modulStatistiki') {
            obnovitStatistiku();
        }
    });
});
const vvodZadachi = document.getElementById('vvod Zadachi');
const btnDobavitZadachu = document.getElementById('btnDobavitZadachu');
const spisokZadachEl = document.getElementById('spisokZadach');
let massivZadach = JSON.parse(localStorage.getItem('portall_zadachi')) || [];
function sohranitZadachi() {
    localStorage.setItem('portall_zadachi', JSON.stringify(massivZadach));
}
function otrisovatZadachi() {
    spisokZadachEl.innerHTML = '';
    massivZadach.forEach((zadacha, index) => {
        let li = document.createElement('li');
        if (zadacha.isDone) li.classList.add('vypolnena');
        li.innerHTML = `
            <span>${zadacha.text}</span>
            <div>
                <button onclick="pereklyuchitZadachu(${index})" style="background:none; border:none; cursor:pointer; margin-right:5px;">✔️</button>
                <button class="knopka-udaleniya" onclick="udalitZadachu(${index})">✖</button>
            </div>
        `;
        spisokZadachEl.appendChild(li);
    });
}
btnDobavitZadachu.addEventListener('click', function() {
    let tekst = vvodZadachi.value.trim();
    if (tekst === '') return;
    massivZadach.push({ text: tekst, isDone: false });
    vvodZadachi.value = '';
    sohranitZadachi();
    otrisovatZadachi();
});
window.pereklyuchitZadachu = function(index) {
    massivZadach[index].isDone = !massivZadach[index].isDone;
    sohranitZadachi();
    otrisovatZadachi();
}
window.udalitZadachu = function(index) {
    massivZadach.splice(index, 1);
    sohranitZadachi();
    otrisovatZadachi();
}
const vvodZametkiZagolovok = document.getElementById('vvodZametkiZagolovok');
const vvodZametkiTekst = document.getElementById('vvodZametkiTekst');
const btnDobavitZametku = document.getElementById('btnDobavitZametku');
const setkaZametokEl = document.getElementById('setkaZametok');
let massivZametok = JSON.parse(localStorage.getItem('portall_zametki')) || [];
function sohranitZametki() {
    localStorage.setItem('portall_zametki', JSON.stringify(massivZametok));
}
function otrisovatZametki() {
    setkaZametokEl.innerHTML = '';
    massivZametok.forEach((zametka, index) => {
        let div = document.createElement('div');
        div.className = 'kartochka-zametki';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h4>${zametka.title}</h4>
                <button class="knopka-udaleniya" onclick="udalitZametku(${index})">✖</button>
            </div>
            <p>${zametka.body}</p>
        `;
        setkaZametokEl.appendChild(div);
    });
}
btnDobavitZametku.addEventListener('click', function() {
    let zagolovok = vvodZametkiZagolovok.value.trim();
    let tekst = vvodZametkiTekst.value.trim();
    if (zagolovok === '' || tekst === '') return;
    massivZametok.push({ title: zagolovok, body: tekst });
    vvodZametkiZagolovok.value = '';
    vvodZametkiTekst.value = '';
    sohranitZametki();
    otrisovatZametki();
});
window.udalitZametku = function(index) {
    massivZametok.splice(index, 1);
    sohranitZametki();
    otrisovatZametki();
}
const statVsegoZadach = document.getElementById('statVsegoZadach');
const statVypolnenoZadach = document.getElementById('statVypolnenoZadach');
const statVsegoZametok = document.getElementById('statVsegoZametok');
const btnOchistitVse = document.getElementById('btnOchistitVse');
function obnovitStatistiku() {
    statVsegoZadach.innerText = massivZadach.length;
    statVypolnenoZadach.innerText = massivZadach.filter(z => z.isDone).length;
    statVsegoZametok.innerText = massivZametok.length;
}
btnOchistitVse.addEventListener('click', function() {
    if (confirm('Точно сбросить все данные портала?')) {
        localStorage.clear();
        massivZadach = [];
        massivZametok = [];
        otrisovatZadachi();
        otrisovatZametki();
        obnovitStatistiku();
    }
});
otrisovatZadachi();
otrisovatZametki();