// --- Core Data Architecture ---
let pricingData = [
    { width: "300 MM", type: "Fabric Ply", qty: "1.5 Liters", labor: 2500, total: 5500 },
    { width: "500 MM", type: "Fabric Ply", qty: "2.0 Liters", labor: 3500, total: 7500 },
    { width: "800 MM", type: "Steel Cord", qty: "3.5 Liters", labor: 5000, total: 11500 },
    { width: "1200 MM", type: "Heavy Steel", qty: "5.0 Liters", labor: 7500, total: 16500 }
];

let serviceLocations = [
    "Salem Industrial Estate", "Coimbatore Engineering Hub", "Hosur Manufacturing Zone", 
    "Chennai Port Area", "Trichy Heavy Industry Belt", "Madurai Industrial Cluster"
];

// --- Core App Initializer ---
document.addEventListener("DOMContentLoaded", () => {
    renderPricingTable();
    renderLocations();
    initNavigationModule();
    initCalculatorModule();
    initAdminModule();
});

// --- Dynamic Table Renderer ---
function renderPricingTable() {
    const tbody = document.querySelector("#pricing-table tbody");
    if (!tbody) return;
    
    tbody.innerHTML = pricingData.map(item => `
        <tr>
            <td><strong>${item.width}</strong></td>
            <td>${item.type}</td>
            <td>${item.qty}</td>
            <td>₹${item.labor.toLocaleString('en-IN')}</td>
            <td><strong class="text-orange">₹${item.total.toLocaleString('en-IN')}</strong></td>
        </tr>
    `).join('');
}

// --- Dynamic Location Renderer ---
function renderLocations() {
    const list = document.getElementById("location-list");
    if (!list) return;
    list.innerHTML = serviceLocations.map(loc => `<li>${loc}</li>`).join('');
}

// --- Mobile Navigation System ---
function initNavigationModule() {
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navMenu = document.getElementById("nav-menu");

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
            mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        });

        // Auto collapse menu items on dynamic tracking hit
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove("open");
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            });
        });
    }
}

// --- Travel Overhead Calculation Algorithm ---
function initCalculatorModule() {
    const calcBtn = document.getElementById("calculate-btn");
    if (!calcBtn) return;

    calcBtn.addEventListener("click", () => {
        const distance = parseFloat(document.getElementById("calc-distance").value);
        const resultBlock = document.getElementById("calc-result");
        
        if (isNaN(distance) || distance < 0) {
            alert("Please provide a valid distance scalar metric.");
            return;
        }

        let rangeStr = "";
        let fuelCharge = 0;
        let travelCharge = 0;

        // Structured distance banding
        if (distance <= 20) {
            rangeStr = "0 - 20 KM Range";
            fuelCharge = 500;
            travelCharge = 1200;
        } else if (distance <= 50) {
            rangeStr = "20 - 50 KM Range";
            fuelCharge = 1200;
            travelCharge = 2500;
        } else if (distance <= 100) {
            rangeStr = "50 - 100 KM Range";
            fuelCharge = 2500;
            travelCharge = 4500;
        } else {
            rangeStr = "Extended Outstation (> 100 KM)";
            fuelCharge = distance * 28; // Dynamic rate allocation 
            travelCharge = distance * 50;
        }

        // DOM Injection
        document.getElementById("res-range").innerText = rangeStr;
        document.getElementById("res-fuel").innerText = `₹${fuelCharge.toLocaleString('en-IN')}`;
        document.getElementById("res-total").innerText = `₹${(fuelCharge + travelCharge).toLocaleString('en-IN')}`;
        
        resultBlock.classList.remove("hidden");
    });
}

// --- System Admin Dashboard UI Logic ---
function initAdminModule() {
    const adminToggleBtn = document.getElementById("admin-toggle-btn");
    const adminModal = document.getElementById("admin-modal");
    const closeModal = document.getElementById("admin-close");
    
    if (!adminModal) return;

    // Toggle Visibility Matrix
    adminToggleBtn.addEventListener("click", () => adminModal.classList.add("open"));
    closeModal.addEventListener("click", () => adminModal.classList.remove("open"));
    
    // Close modal on outer canvas hit
    window.addEventListener("click", (e) => {
        if (e.target === adminModal) adminModal.classList.remove("open");
    });

    // Tab Interface System
    const tabs = document.querySelectorAll(".admin-tabs button");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
            
            tab.classList.add("active");
            document.getElementById(tab.getAttribute("data-tab")).classList.add("active");
        });
    });

    // Event Hook: Dynamic New Rate Injection
    document.getElementById("admin-price-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const width = document.getElementById("adm-width").value;
        const type = document.getElementById("adm-type").value;
        const qty = document.getElementById("adm-qty").value;
        const labor = parseInt(document.getElementById("adm-labor").value);
        const total = parseInt(document.getElementById("adm-total").value);

        pricingData.push({ width, type, qty, labor, total });
        renderPricingTable(); // Refresh UI output
        
        e.target.reset();
        alert("Configuration item successfully bound to runtime state matrix.");
    });

    // Event Hook: Global Structural Content Mutation
    document.getElementById("admin-info-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const newName = document.getElementById("adm-owner-name").value;
        const newPhone = document.getElementById("adm-owner-phone").value;
        const newWA = document.getElementById("adm-owner-wa").value;
        const newEmail = document.getElementById("adm-owner-email").value;
        const newAddr = document.getElementById("adm-owner-addr").value;
        const cities = document.getElementById("adm-new-city").value;

        // Perform selective overrides if nodes contain data strings
        if (newName) document.getElementById("info-name").innerText = newName;
        if (newPhone) document.getElementById("info-phone").innerText = newPhone;
        if (newWA) document.getElementById("info-whatsapp").innerText = newWA;
        if (newEmail) document.getElementById("info-email").innerText = newEmail;
        if (newAddr) document.getElementById("info-address").innerText = newAddr;
        
        if (cities) {
            const cityArr = cities.split(",").map(c => c.trim()).filter(c => c.length > 0);
            serviceLocations = [...serviceLocations, ...cityArr];
            renderLocations();
        }

        alert("Global configuration vectors written successfully.");
        adminModal.classList.remove("open");
    });
}

// --- Standard Form Pipeline intercept ---
document.getElementById("lead-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you. Your industrial field request routing ticket has been simulated.");
    e.target.reset();
});