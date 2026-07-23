/* =====================================================
   Guide Vacances Bourgogne
   script.js
===================================================== */

/*******************************************************
 * Bouton impression PDF
 *******************************************************/
const printBtn = document.getElementById("printBtn");

if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
}

/*******************************************************
 * Création des tableaux
 *******************************************************/
function renderTable(containerId, data) {

    const container = document.getElementById(containerId);

    if (!container || !Array.isArray(data)) return;

    const wrapper = document.createElement("div");
    wrapper.className = "table-container";

    const table = document.createElement("table");

    const thead = document.createElement("thead");

    const tbody = document.createElement("tbody");

    table.appendChild(thead);

    table.appendChild(tbody);

    /***************************************************
     * Colonnes
     ***************************************************/
    const headers = Object.keys(data[0]);

    const trHead = document.createElement("tr");

    headers.forEach(header => {

        const th = document.createElement("th");

        th.innerText = header;

        trHead.appendChild(th);

    });

    thead.appendChild(trHead);

    /***************************************************
     * Lignes
     ***************************************************/
    data.forEach(item => {

        const tr = document.createElement("tr");

        headers.forEach(key => {

            const td = document.createElement("td");

            const value = item[key];

            if (key.toLowerCase().includes("google")) {

                const a = document.createElement("a");

                a.href = value;

                a.target = "_blank";

                a.className = "maps-btn";

                a.innerText = "Ouvrir";

                td.appendChild(a);

            }

            else {

                td.innerHTML = value;

            }

            tr.appendChild(td);

        });

        tbody.appendChild(tr);

    });

    wrapper.appendChild(table);

    container.innerHTML = "";

    container.appendChild(wrapper);

}

/*******************************************************
 * Recherche
 *******************************************************/
function installSearch(inputId, containerId, data) {

    const input = document.getElementById(inputId);

    if (!input) return;

    input.addEventListener("input", () => {

        const search = input.value.toLowerCase();

        const filtered = data.filter(item => {

            return Object.values(item)

                .join(" ")

                .toLowerCase()

                .includes(search);

        });

        renderTable(containerId, filtered);

    });

}

/*******************************************************
 * Initialisation
 *******************************************************/
window.addEventListener("DOMContentLoaded", () => {

    if (typeof TAB1 !== "undefined") {

        renderTable("tab1Container", TAB1);

        installSearch(

            "searchTab1",

            "tab1Container",

            TAB1

        );

    }

    if (typeof TAB2 !== "undefined") {

        renderTable("tab2Container", TAB2);

        installSearch(

            "searchTab2",

            "tab2Container",

            TAB2

        );

    }

    if (typeof MARCHES !== "undefined") {

        renderTable(

            "marchesContainer",

            MARCHES

        );

    }

});

/*******************************************************
 * Scroll fluide
 *******************************************************/
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

        const target = document.querySelector(

            link.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*******************************************************
 * Retour en haut
 *******************************************************/
const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";

topButton.style.bottom = "20px";

topButton.style.right = "20px";

topButton.style.width = "50px";

topButton.style.height = "50px";

topButton.style.border = "none";

topButton.style.borderRadius = "50%";

topButton.style.background = "#7b1e3d";

topButton.style.color = "white";

topButton.style.cursor = "pointer";

topButton.style.display = "none";

topButton.style.boxShadow = "0 10px 25px rgba(0,0,0,.2)";

window.addEventListener("scroll", () => {

    topButton.style.display =

        window.scrollY > 300

            ? "block"

            : "none";

});

topButton.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};