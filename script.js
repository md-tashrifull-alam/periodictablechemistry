const table = document.getElementById("periodic-table");
// Period Number

for(let i=1;i<=7;i++){

    const period=document.createElement("div");

    period.className="period-label";

    period.innerHTML=i;

    period.style.gridColumn=1;

    period.style.gridRow=i+1;

    table.appendChild(period);

}
// Group Number (1–18)

for(let i=1;i<=18;i++){

    const group=document.createElement("div");

    group.className="group-label";

    group.innerHTML=i;

    group.style.gridColumn=i+1;

    group.style.gridRow=1;

    table.appendChild(group);

}
elements.forEach(element=>{

    const box=document.createElement("div");

    box.className=`element ${element.category}`;

    box.style.gridColumn=element.group + 1;
    box.style.gridRow=element.period + 1;

    box.dataset.name=element.name.toLowerCase();
    box.dataset.symbol=element.symbol.toLowerCase();
    box.dataset.number=element.number;

    box.innerHTML=`

        <div class="number">${element.number}</div>

        <div class="symbol">${element.symbol}</div>

    `;

    box.onclick=()=>{

        document.getElementById("element-name").innerHTML=
        `${element.name} (${element.symbol})`;

        document.getElementById("element-info").innerHTML=`

        <table>

        <tr><td><b>Atomic Number</b></td><td>${element.number}</td></tr>

        <tr><td><b>Atomic Mass</b></td><td>${element.mass}</td></tr>

        <tr><td><b>Electron Config</b></td><td>${element.electron}</td></tr>

        <tr><td><b>Density</b></td><td>${element.density}</td></tr>

        <tr><td><b>Melting Point</b></td><td>${element.melting}</td></tr>

        <tr><td><b>Boiling Point</b></td><td>${element.boiling}</td></tr>

        <tr><td><b>Discoverer</b></td><td>${element.discoverer}</td></tr>

        <tr><td><b>Discovery Year</b></td><td>${element.year}</td></tr>

        <tr><td><b>Category</b></td><td>${element.category}</td></tr>

        <tr><td><b>Group</b></td><td>${element.group}</td></tr>

        <tr><td><b>Period</b></td><td>${element.period}</td></tr>

        </table>

        `;

        popup.style.display="flex";

    };

    table.appendChild(box);

});

document.getElementById("close").onclick = function () {

    document.getElementById("popup").style.display = "none";

};

window.onclick = function (e) {

    if (e.target == document.getElementById("popup")) {

        document.getElementById("popup").style.display = "none";

    }

};
const search = document.getElementById("search");

search.addEventListener("keyup",function(){

    let value=this.value.toLowerCase();

    document.querySelectorAll(".element").forEach(box=>{

        let name=box.dataset.name;

        let symbol=box.dataset.symbol;

        let number=box.dataset.number;

        if(

            name.includes(value) ||

            symbol.includes(value) ||

            number==value

        ){

            box.style.display="flex";

        }

        else{

            box.style.display="none";

        }

    });

});