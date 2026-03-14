const sheetURL = "https://docs.google.com/spreadsheets/d/1uEyRAr5SsxQ9gbPOKRe8N5PAt9HXfk-LRTCU_srNp3w/export?format=csv";

async function loadData(){

const response = await fetch(sheetURL);
const data = await response.text();

const rows = data.split("\n").slice(1);

let html="";

rows.forEach(row =>{

const cols = row.split(",");

html += `
<tr>
<td>${cols[0]}</td>
<td>${cols[1]}</td>
<td>${cols[2]}</td>
</tr>
`;

});

document.querySelector("#pointsTable tbody").innerHTML = html;

}

loadData();

/* auto refresh every seconds */

setInterval(loadData,300);