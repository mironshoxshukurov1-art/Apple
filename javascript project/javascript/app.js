const typed = new Typed('#typed2', {
    strings: ['Apple Store', 'future', 'iPhone', 'MacBook', 'iPad', 'AirPods', 'Creativity '],
    typeSpeed: 80,
    backSpeed: 50,

});

const navItems = document.querySelectorAll('.nav-item');
const megaMenu = document.getElementById('mega-menu');
const menuContent = document.getElementById('menu-content');
const overlay = document.getElementById('overlay');

const appleData = {
    store: {
        shop: ["Shop the Latest", "Mac", "iPad", "iPhone", "Apple Watch", "Apple Vision Pro"],
        links: ["Find a Store", "Order Status", "Apple Trade In", "Financing"]
    },
    mac: {
        shop: ["Explore All Mac", "MacBook Air", "MacBook Pro", "iMac", "Mac mini", "Mac Studio"],
        links: ["Mac Support", "macOS Sequoia", "Continuity", "iCloud+", "Mac for Business"]
    },
    ipad: {
        shop: ["Explore All iPad", "iPad Pro", "iPad Air", "iPad", "iPad mini", "Apple Pencil"],
        links: ["iPad Support", "iPadOS 18", "Apple Intelligence", "Education"]
    },
    iphone: {
        shop: ["Explore All iPhone", "iPhone 16 Pro", "iPhone 16", "iPhone 15", "iPhone 14", "iPhone SE"],
        links: ["iPhone Support", "iOS 18", "Apple Intelligence", "Switch from Android"]
    },
    watch: {
        shop: ["Explore All Apple Watch", "Apple Watch Series 10", "Apple Watch Ultra 2", "Apple Watch SE"],
        links: ["Watch Support", "watchOS 11", "Apple Fitness+"]
    },
    vision: {
        shop: ["Explore Apple Vision Pro", "Buy Apple Vision Pro", "Apple Vision Pro Accessories"],
        links: ["Vision Pro Support", "visionOS 2", "Book a Demo"]
    },
    support: {
        shop: ["iPhone Support", "Mac Support", "iPad Support", "Watch Support", "AirPods Support"],
        links: ["AppleCare+", "Repair & Service", "Community"]
    }
};

function showMenu(type) {
    const data = appleData[type];
    if (!data) return;

    menuContent.innerHTML = `
                <div class="col-span-8">
                    <h3 class="text-xs text-gray-400 mb-6 font-medium">Shop</h3>
                    <div class="flex flex-col gap-3">
                        ${data.shop.map(item => `<a href="#" class="text-2xl font-semibold text-[#1d1d1f] hover:opacity-60 transition-opacity">${item}</a>`).join('')}
                    </div>
                </div>
                <div class="col-span-4 border-l border-gray-300 pl-8">
                    <h3 class="text-xs text-gray-400 mb-6 font-medium">Quick Links</h3>
                    <div class="flex flex-col gap-2">
                        ${data.links.map(item => `<a href="#" class="text-[12px] font-semibold text-[#1d1d1f] hover:text-blue-600 transition-colors">${item}</a>`).join('')}
                    </div>
                </div>
            `;

    megaMenu.style.height = "480px";
    overlay.style.opacity = "1";
    overlay.style.pointerEvents = "auto";
    setTimeout(() => menuContent.style.opacity = "1", 100);
}

function hideMenu() {
    megaMenu.style.height = "0";
    menuContent.style.opacity = "0";
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";
}

navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const type = item.getAttribute('data-menu');
        showMenu(type);
    });
});

window.addEventListener('mouseover', (e) => {
    if (!megaMenu.contains(e.target) && !e.target.closest('.nav-item') && !e.target.closest('header')) {
        hideMenu();
    }
});

let plus = document.querySelectorAll('.plus')
let minus = document.querySelectorAll('.minus')
let num = document.querySelectorAll('.num')
let prices = document.querySelectorAll('.price')
let allPrice = document.querySelectorAll('.all_price')

function editNumber(text) {
    let num = ''
    for (let i = 0; i < text.length; i++) {
        if (text.charAt(i) > 0 || text.charAt(i) === '0') {
            num += text.charAt(i)
        }
    }
    return num
}

plus.forEach((add, i) => {
    add.addEventListener('click', () => {
        num[i].textContent = +num[i].textContent + 1
        allPrice[i].textContent = `${editNumber(prices[i].textContent) * num[i].textContent} sum`
    })
})
minus.forEach((remove, i) => {
    remove.addEventListener('click', () => {
        if (num[i].textContent == 0) return false
        num[i].textContent = +num[i].textContent - 1
        allPrice[i].textContent = `${editNumber(prices[i].textContent) * num[i].textContent} sum`
    })
})
















let openMenu = document.querySelector('.open')
let closeMenu = document.querySelector('.close')
let menu = document.querySelector('.menu')

function calculateTotalPrice() {
    let total = 0
    let itemsList = []
    
    prices.forEach((price, i) => {
        let quantity = +num[i].textContent
        if (quantity > 0) {
            let priceValue = editNumber(price.textContent)
            let itemTotal = priceValue * quantity
            total += itemTotal
            itemsList.push({
                name: document.querySelectorAll('h3')[i].textContent,
                price: priceValue,
                quantity: quantity,
                itemTotal: itemTotal
            })
        }
    })
    
    return { total, itemsList }
}















closeMenu.addEventListener('click', () => {
    menu.classList.remove('top-0')
    menu.classList.add('top-[-100%]')
})

openMenu.addEventListener('click', () => {
    let { total, itemsList } = calculateTotalPrice()
    let menuContent = menu.querySelector('div')
    
    if (itemsList.length === 0) {
        menuContent.innerHTML = `
            <h2 class="text-2xl font-bold mb-5">Shopping Cart</h2>
            <p class="my-10 text-center">
                Hali Xarid <br />
                Qilmagansiz
            </p>
            <button class="absolute text-2xl cursor-pointer right-5 top-4 close">
                &times;
            </button>
        `
    } else {
        let itemsHTML = itemsList.map(item => `
            <div class="flex justify-between py-2 border-b border-gray-300">
                <div>
                    <p class="font-semibold">${item.name}</p>
                    <p class="text-sm text-gray-600">${item.quantity} x ${item.price} sum</p>
                </div>
                <p class="font-semibold">${item.itemTotal} sum</p>
            </div>
        `).join('')
        
        menuContent.innerHTML = `
            <h2 class="text-2xl font-bold mb-5">Shopping Cart</h2>
            <div class="max-h-[300px] overflow-y-auto mb-5">
                ${itemsHTML}
            </div>
            <div class="flex justify-between text-xl font-bold border-t-2 border-gray-300 pt-4 mt-4">
                <span>Total:</span>
                <span>${total} sum</span>
            </div>
            <button class="absolute text-2xl cursor-pointer right-5 top-4 close">
                &times;
            </button>
        `
    }

    menu.classList.remove('top-[-100%]')
    menu.classList.add('top-0')

    // Re-attach close button listener
    document.querySelector('.close').addEventListener('click', () => {
        menu.classList.remove('top-0')
        menu.classList.add('top-[-100%]')
    })
})