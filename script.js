let name = document.querySelector('#name_operation');
let price = document.querySelector('#price_operation');
let date = document.querySelector('#date_operation');
let form = document.querySelector('#form');
let income = document.querySelector('#income');
let expense = document.querySelector('#expense');
let operations = document.querySelector('#all_operations');
let total_income = document.querySelector('#total_income');
let total_expense = document.querySelector('#total_expense');
let total = document.querySelector('#total');
let currency = document.querySelector('#currency')
let dark = document.querySelector('#dark')
let light = document.querySelector('#light')
let body = document.querySelector('#body')
let importJS = document.querySelector('#importJS')
let exportJS = document.querySelector('#exportJS')
let editData = document.querySelector('#edit')
let deleteData = document.querySelector('#delete')
let id = 1;
let informations = []
window.onload = function ()
{
    let loadInformations = localStorage.getItem('savedInformations');
    const themeLight = document.cookie.match(/theme-light/);
    const themeDark = document.cookie.match(/theme-dark/);
    if (loadInformations)
    {
        let cheaked = JSON.parse(loadInformations);
        informations = cheaked
        showData(informations)
    }
    if (themeLight)
    {
       body.style.backgroundColor = '#FFFFFF';
    }
    if (themeDark)
    {
        body.style.backgroundColor = '#000000';
    }
}
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (name.value !== '' && price.value !== '' && date.value !== '' && price.value > 0)
    {
        addOperations(name.value, price.value, date.value, currency.value);
    }
    else
    {
        alert("Invalid operation");
    }
})
light.addEventListener('click',(e) => {
   let light = body.style.backgroundColor = '#FFFFFF';

   document.cookie = "theme-light=" + light + "; max-age=" + 7*24*60*60;
})
dark.addEventListener('click',() => {
    let dark = body.style.backgroundColor = '#000000';
    document.cookie = "theme-dark=" + dark + "; max-age=" + 7*24*60*60;

})
editData.addEventListener('click',() => {
    let editData = Number(prompt("Enter ID of operation to change:"));
    let item = informations[editData - 1];

    let newName = prompt("Enter new name:", item.name);
    let newPrice = prompt("Enter new price:", item.price);
    let newDate = prompt("Enter new date:", item.date);
    let newCurrency = prompt("Enter currency ($, €, ₼):", item.currency);

    item.name = newName;
    item.price = Number(newPrice);
    item.date = newDate;
    item.currency = newCurrency;

    saveData(informations);
    showData(informations);
    Totals(informations);
})
deleteData.addEventListener('click',() => {
    let deleteData = Number(prompt("Enter ID of operation to delete:"));
    let index = deleteData - 1;
    informations.splice(index,1)
    saveData(informations);
    showData(informations);
    Totals(informations);
})
importJS.addEventListener('click',() => {
    let loadInformations = localStorage.getItem('savedInformations');
    if (loadInformations)
    {
        informations = JSON.parse(loadInformations);
        showData(informations);
        Totals(informations);
    }

})
exportJS.addEventListener('click',() => {
    let savedInformation = JSON.stringify(informations);
    localStorage.setItem('savedInformations', savedInformation)
})
function addOperations(name, price, date,currency) {
if (income.checked)
{
    let data = {

        id: id++,
        name: name,
        price: Number(price),
        date: date,
        type: "income",
        currency: currency
    }
    informations.push(data)
    saveData(informations)
    showData(informations)
    Totals(informations)
}
else if (expense.checked)
{
    let data = {

        id: id++,
        name: name,
        price: Number(price),
        date: date,
        type: "expense",
        currency: currency
    }
    informations.push(data)
    saveData(informations)
    showData(informations)
    Totals(informations)
}
}
function showData(informations)
{
    operations.innerHTML = ''
    for (let i = 0; i < informations.length; i++)
    {
        let item = informations[i];
        operations.innerHTML += `Name of operation: ${item.name} | Price: ${item.price}${item.currency} | Date: ${item.date} <br>`;
    }
}
function Totals(informations)
{
    let incomeTotal = 0;
    let expenseTotal = 0;

    for (let i = 0; i < informations.length; i++)
    {
        let item = informations[i];
        if (item.type === 'income')
        {
            incomeTotal += item.price;
        } else if (item.type === 'expense')
        {
            expenseTotal += item.price;
        }
    }

    let result = incomeTotal - expenseTotal;
    total_income.innerText = `Income: ${incomeTotal}${currency.value}`;
    total_expense.innerText = `Expense: ${expenseTotal}${currency.value}`;
    total.innerHTML = `Total: ${result}${currency.value}`;
}
function saveData(informations)
{
    let savedInformation = JSON.stringify(informations);
    localStorage.setItem('savedInformations', savedInformation);
}
