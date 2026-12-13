function renderSite() {
    document.getElementById('pageTitle').innerText = siteData.pageTitle;
    document.getElementById('displayTopBar').innerText = siteData.topBar;
    document.getElementById('displayBrand').innerText = siteData.brand;
    document.getElementById('displayHotline').innerText = siteData.hotline;
    document.getElementById('displayHeroTitle').innerText = siteData.heroTitle;
    document.getElementById('displayHeroSub').innerText = siteData.heroSub;
    document.getElementById('displayHeroBtn').innerText = siteData.heroBtn;
    document.getElementById('displaySectionTitle').innerText = siteData.sectionTitle;
    document.getElementById('displayTrust1').innerText = siteData.trust1;
    document.getElementById('displayTrust2').innerText = siteData.trust2;
    document.getElementById('displayTrust3').innerText = siteData.trust3;
    document.getElementById('displayFooter').innerText = siteData.footer;

    const grid = document.getElementById('productGrid');
    grid.innerHTML = "";
    siteData.products.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
                <img src="${p.image}" alt="${p.name}" class="product-img" onclick="openOrderModal(${p.id})">
                <div class="card-body">
                    <div class="card-title" onclick="openOrderModal(${p.id})">${p.name}</div>
                    <div class="card-sub">${p.subtitle}</div>
                    <div class="price-row">
                        ${p.oldPrice ? `<span class="old-p">${p.oldPrice}</span>` : ""}
                        <span class="new-p">${p.newPrice}</span>
                    </div>
                    <button class="btn-buy" onclick="openOrderModal(${p.id})">Buy Now ➔</button>
                </div>
            </div>
        `;
    });
}

function openOrderModal(id) {
    const p = siteData.products.find(item => item.id === id);
    document.getElementById('modalImg').src = p.image;
    document.getElementById('modalTitle').innerText = p.name;
    document.getElementById('modalOldPrice').innerText = p.oldPrice;
    document.getElementById('modalNewPrice').innerText = p.newPrice;
    document.getElementById('modalNotes').innerText = p.notes;
    document.getElementById('modalDesc').innerText = p.desc;
    document.getElementById('selectedProduct').value = p.name;
    document.getElementById('selectedPrice').value = p.newPrice;
    document.getElementById('orderModal').style.display = "block";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

document.getElementById('whatsappOrderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const message = `*NEW ORDER - ${siteData.brand}*%0A%0A` +
                    `*Product:* ${document.getElementById('selectedProduct').value} (${document.getElementById('selectedPrice').value})%0A` +
                    `*Package:* ${document.getElementById('custQty').value}%0A` +
                    `*Name:* ${document.getElementById('custName').value}%0A` +
                    `*Phone:* ${document.getElementById('custPhone').value}%0A` +
                    `*Address:* ${document.getElementById('custAddress').value}%0A%0A` +
                    `Please confirm my Cash on Delivery order.`;
    window.open(`https://wa.me/${siteData.whatsapp}?text=${message}`, '_blank');
});

function openAdmin() {
    const pass = prompt("Admin Password ඇතුළත් කරන්න:");
    if (pass === "rose123") {
        loadGeneralInputs();
        resetProductForm();
        renderAdminList();
        document.getElementById('adminModal').style.display = "block";
    } else if (pass !== null) {
        alert("Password වැරදියි!");
    }
}

function loadGeneralInputs() {
    document.getElementById('editPageTitle').value = siteData.pageTitle;
    document.getElementById('editTopBar').value = siteData.topBar;
    document.getElementById('editBrand').value = siteData.brand;
    document.getElementById('editHotline').value = siteData.hotline;
    document.getElementById('editWhatsapp').value = siteData.whatsapp;
    document.getElementById('editHeroTitle').value = siteData.heroTitle;
    document.getElementById('editHeroSub').value = siteData.heroSub;
    document.getElementById('editHeroBtn').value = siteData.heroBtn;
    document.getElementById('editSectionTitle').value = siteData.sectionTitle;
    document.getElementById('editTrust1').value = siteData.trust1;
    document.getElementById('editTrust2').value = siteData.trust2;
    document.getElementById('editTrust3').value = siteData.trust3;
    document.getElementById('editFooter').value = siteData.footer;
}

function applyGeneralSettings() {
    siteData.pageTitle = document.getElementById('editPageTitle').value;
    siteData.topBar = document.getElementById('editTopBar').value;
    siteData.brand = document.getElementById('editBrand').value;
    siteData.hotline = document.getElementById('editHotline').value;
    siteData.whatsapp = document.getElementById('editWhatsapp').value;
    siteData.heroTitle = document.getElementById('editHeroTitle').value;
    siteData.heroSub = document.getElementById('editHeroSub').value;
    siteData.heroBtn = document.getElementById('editHeroBtn').value;
    siteData.sectionTitle = document.getElementById('editSectionTitle').value;
    siteData.trust1 = document.getElementById('editTrust1').value;
    siteData.trust2 = document.getElementById('editTrust2').value;
    siteData.trust3 = document.getElementById('editTrust3').value;
    siteData.footer = document.getElementById('editFooter').value;
    renderSite();
    alert("Site Text වෙනස්කම් යාවත්කාලීන විය!");
}

function renderAdminList() {
    const list = document.getElementById('adminProductList');
    list.innerHTML = "";
    siteData.products.forEach((p, index) => {
        list.innerHTML += `
            <div class="admin-item">
                <span><b>${index + 1}. ${p.name}</b> - ${p.newPrice}</span>
                <div class="admin-actions">
                    <button class="btn-mini btn-move" onclick="moveProduct(${index}, -1)">▲</button>
                    <button class="btn-mini btn-move" onclick="moveProduct(${index}, 1)">▼</button>
                    <button class="btn-mini btn-edit" onclick="startEditProduct(${index})">Edit</button>
                    <button class="btn-mini btn-del" onclick="deleteProduct(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

function moveProduct(index, direction) {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= siteData.products.length) return;
    const temp = siteData.products[index];
    siteData.products[index] = siteData.products[newIndex];
    siteData.products[newIndex] = temp;
    renderAdminList();
    renderSite();
}

function startEditProduct(index) {
    const p = siteData.products[index];
    document.getElementById('editingIndex').value = index;
    document.getElementById('productFormHeading').innerText = `5. Edit Perfume: ${p.name}`;
    document.getElementById('saveProductBtn').innerText = "✓ Update Perfume";
    document.getElementById('cancelEditBtn').style.display = "inline-block";

    document.getElementById('pName').value = p.name;
    document.getElementById('pSub').value = p.subtitle;
    document.getElementById('pOld').value = p.oldPrice;
    document.getElementById('pNew').value = p.newPrice;
    document.getElementById('pBadge').value = p.badge;
    document.getElementById('pImg').value = p.image;
    document.getElementById('pNotes').value = p.notes;
    document.getElementById('pDesc').value = p.desc;
}

function resetProductForm() {
    document.getElementById('editingIndex').value = "-1";
    document.getElementById('productFormHeading').innerText = "5. Add New Perfume";
    document.getElementById('saveProductBtn').innerText = "+ Add Perfume";
    document.getElementById('cancelEditBtn').style.display = "none";
    ['pName', 'pSub', 'pOld', 'pNew', 'pBadge', 'pImg', 'pNotes', 'pDesc'].forEach(id => {
        document.getElementById(id).value = "";
    });
}

function saveProductForm() {
    const name = document.getElementById('pName').value.trim();
    const newPrice = document.getElementById('pNew').value.trim();
    if (!name || !newPrice) {
        alert("කරුණාකර Perfume නම සහ Sale Price ඇතුළත් කරන්න!");
        return;
    }

    const editIdx = parseInt(document.getElementById('editingIndex').value, 10);
    const existingId = editIdx >= 0 ? siteData.products[editIdx].id : Date.now();

    const productObj = {
        id: existingId,
        name: name,
        subtitle: document.getElementById('pSub').value.trim() || "Long Lasting Perfume",
        oldPrice: document.getElementById('pOld').value.trim(),
        newPrice: newPrice,
        badge: document.getElementById('pBadge').value.trim(),
        image: document.getElementById('pImg').value.trim() || "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        notes: document.getElementById('pNotes').value.trim(),
        desc: document.getElementById('pDesc').value.trim()
    };

    if (editIdx >= 0) {
        siteData.products[editIdx] = productObj;
        alert("Perfume විස්තරය සාර්ථකව Edit විය!");
    } else {
        siteData.products.push(productObj);
        alert("අලුත් Perfume එක එකතු විය!");
    }

    resetProductForm();
    renderAdminList();
    renderSite();
}

function deleteProduct(index) {
    if (confirm("මෙම Perfume එක ඉවත් කරන්නද?")) {
        siteData.products.splice(index, 1);
        resetProductForm();
        renderAdminList();
        renderSite();
    }
}

function exportUpdatedDataJS() {
    applyGeneralSettings();
    const updatedDataJS = `let siteData = ${JSON.stringify(siteData, null, 4)};
`;

    navigator.clipboard.writeText(updatedDataJS).then(() => {
        alert("✅ යාවත්කාලීන කළ data.js Code එක Copy විය!\n\nදැන් GitHub වෙත ගොස් data.js ගොනුව Edit කර, පැරණි Code එක ඉවත් කර මෙය Paste කර Commit කරන්න.");
    }).catch(() => {
        alert("Copy කිරීමට නොහැකි විය. Browser Permissions පරීක්ෂා කරන්න.");
    });
}

renderSite();
