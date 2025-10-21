import {getStockData} from './fakeStockAPI.js';

let previousPrice = null;

function createPriceIcon() {
    const img = document.createElement('img');
    img.id = 'price-icon'
    img.src = './neutral.png';
    img.alt = 'no change';
    img.style.width = '40px';
    img.style.height = '30px';
    img.style.marginLeft = '10px'
    return img
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout( function() {    
        const priceEl = document.getElementById('price');
        const priceIcon = createPriceIcon();
        priceEl.parentNode.insertBefore(priceIcon, priceEl.nextSibling)
    }, 1500)

    setInterval(function() {
        const stockData = getStockData();
        renderStockTicker(stockData);
    }, 1500)
    
});

function renderStockTicker(stockData){
    const stockDisplayName = document.getElementById("name")
    const stockDisplaySymbol = document.getElementById("symbol")
    const stockDisplayPrice = document.getElementById("price")
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById("time")

    const {name, sym, price, time} = stockData;
    stockDisplayName.innerHTML = name;
    stockDisplaySymbol.innerHTML = sym;
    stockDisplayPrice.innerHTML = price;
    stockDisplayTime.innerHTML = time;

    let currentPrice = price;
    previousPrice === null ? stockDisplayPriceIcon.src = './neutral.png': 
    currentPrice < previousPrice? stockDisplayPriceIcon.src = './down.png':
    currentPrice > previousPrice? stockDisplayPriceIcon.src = './up.png':
    stockDisplayPriceIcon.src = './neutral.png'
    previousPrice = currentPrice
}