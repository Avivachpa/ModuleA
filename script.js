const storage = 'wallet_app_data';
let defaultUser = {
    password: '0000',
    balance: 0,
    massiv: []
};

function load() {
    let saved = localStorage.getItem(storage);
    if (saved) {
        try {
            defaultUser = JSON.parse(saved);
            console.log('Данные загружены:', defaultUser);
            refreshUI();
        } catch (e) {
            console.error('Ошибка загрузки данных:', e);
        }
    } else {
        save(defaultUser);
    }
}

function save(data){
    localStorage.setItem(storage, JSON.stringify(data));
}
load();

document.getElementById('baton').addEventListener('click', function(){ // вход
    let pass = document.getElementById('pass').value
    if(pass === defaultUser.password){
        document.getElementById('err').innerText = '';
        show();
        document.getElementById('pass').value = '';
    } else {
        document.getElementById('err').innerText = 'Неверный пароль';
    }
})
const login = document.getElementById('login');
const main = document.getElementById('screen');

function show() {
  login.classList.remove('active');
  main.classList.add('active');
  refreshUI();
}
function refreshUI() {                                                                                              // оббновить
    document.getElementById('balance').innerText = format(defaultUser.balance).toString();
    console.log('Баланс:', defaultUser.balance);
}
console.log('Загруженные данные:', defaultUser);
console.log('Пароль:', defaultUser.password);

function format(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function Sho(od){                                                                                   // расходы доходф статистика
    if(document.getElementById(od).classList.contains('active')){
        document.getElementById(od).classList.remove('active')
        document.getElementById('okno').classList.remove('active')
    } else {
    document.getElementById('okno').classList.add('active')
    const elements = ['rashod', 'dohod', 'shvabra'];
    elements.forEach(id => {
        document.getElementById(id).classList.remove('active');
    });

    document.getElementById(od).classList.add('active');
}}
document.getElementById('ras').addEventListener('click', function(){
    Sho('rashod');
})
document.getElementById('doh').addEventListener('click', function(){
    Sho('dohod');
})
document.getElementById('statistic').addEventListener('click', function(){
    Sho('shvabra');
    showStatistics();
})
document.getElementById('otpr').addEventListener('click', function(){                                                               //доход
    let dobavka = document.getElementById('taburet').value.trim()
    let cat = document.getElementById('category_dohod').value
    let date = document.getElementById('date_dohod').value

    let sum = parseFloat(dobavka);
    if(isNaN(sum) || sum <= 0){
        alert('Введите корректное число')
        document.getElementById('taburet').value = ''
        return
    }

    if(!date) {
        alert('Выберите дату')
        return
    }

    let massive = {type: 'dohod', amount: sum, category: cat, date: date}

    if (!defaultUser.massiv) {
        defaultUser.massiv = [];
    }

    defaultUser.balance += sum;
    defaultUser.massiv.push(massive);


    save(defaultUser);
    refreshUI();
    document.getElementById('taburet').value = '';
})
document.getElementById('dobavka').addEventListener('click', function(){                                                    //расход добавить
    let dobavka = document.getElementById('stul').value.trim()
    let cat = document.getElementById('category_rashod').value
    let date = document.getElementById('date_rashod').value

    let sum = parseFloat(dobavka);
    if(isNaN(sum) || sum > defaultUser.balance || sum <= 0){
        alert('Введите корректное число')
        document.getElementById('stul').value = '';
        return;
    }

    if(!date) {
        alert('Выберите дату')
        return
    }

    let massive = {type: 'rashod', amount: sum, category: cat, date: date}

    if (!defaultUser.massiv) {
        defaultUser.massiv = [];
    }
    
    defaultUser.balance -= sum;
    defaultUser.massiv.push(massive);

    save(defaultUser);
    refreshUI();
    document.getElementById('stul').value = '';
})

document.getElementById('vihod').addEventListener('click', function(){ //выход
    login.classList.add('active');
    main.classList.remove('active');
    document.getElementById('pass').value = '';
})
document.getElementById('good').addEventListener('click', function(){
    if(document.getElementById('prikol').classList.contains('active')){
        document.getElementById('prikol').classList.remove('active')
    } else {
    document.getElementById('prikol').classList.add('active')
    }
})
document.getElementById('tut').addEventListener('click', function(){
    defaultUser.password = document.getElementById('qcold').value;
    save(defaultUser)
    alert('Пароль успешно изменён')
    document.getElementById('qcold').value = ''
    document.getElementById('prikol').classList.remove('active')
})

function showStatistics() {                             // статистика
    let stats = document.getElementById('stats_display');
    let transactions = defaultUser.massiv || [];
    
    if (transactions.length === 0) {
        stats.innerHTML = '<p>Нет транзакций для отображения</p>';
        return;
    }

    let rashods = {};
    let dohods = {};
    let totalrashod = 0;
    let totaldohod = 0;

    transactions.forEach(t => {
        if (t.type === 'dohod') {
            totaldohod += t.amount;
            dohods[t.category] = (dohods[t.category] || 0) + t.amount;
        } else {
            totalrashod += t.amount;
            rashods[t.category] = (rashods[t.category] || 0) + t.amount;
        }
    });

    let html = `
        <div class="stats">
            <h3>Общая статистика</h3>
            <p>Всего доходов: ${format(totaldohod)} ₽</p>
            <p>Всего расходов: ${format(totalrashod)} ₽</p>
        </div>
        
        <div class="cats">
            <h3>Доходы по категориям</h3>
            ${Object.entries(dohods).map(([cat, amount]) => 
                `<p>${cat}: ${format(amount)} ₽</p>`
            ).join('')}
        </div>
        <div class="cats2">
            <h3>Расходы по категориям</h3>
            ${Object.entries(rashods).map(([cat, amount]) => 
                `<p>${cat}: ${format(amount)} ₽</p>`
            ).join('')}
        </div>
    `;
    
    stats.innerHTML = html;
}
document.getElementById('reset').addEventListener('click', function(){
    defaultUser = {
            password: '0000',
            balance: 0,
            massiv: []
    };
        
    save(defaultUser);
    refreshUI();
    alert('Все данные сброшены успешно')
})