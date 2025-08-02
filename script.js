function clrscreen(){
    document.querySelectorAll(".sundayP,.mondayP,.tuesdayP,.wednesdayP,.thursdayP,.fridayP,.saturdayP").forEach(day=>day.style.display="none");
}
const sunday=document.querySelector(".day1");
sunday.onclick=SP;
function SP(){
    clrscreen();
    document.querySelector(".sundayP").style.display="block";
}
const monday=document.querySelector(".day2");
monday.onclick=MP;
function MP(){
    clrscreen();
    document.querySelector(".mondayP").style.display="block";
}
const tuesday=document.querySelector(".day3");
tuesday.onclick=TuP;
function TuP(){
clrscreen();
document.querySelector(".tuesdayP").style.display="block";
}
const wednesday=document.querySelector(".day4");
wednesday.onclick=WP;
function WP(){
    clrscreen();
    document.querySelector(".wednesdayP").style.display="block";
}
const thursday=document.querySelector(".day5");
thursday.onclick=ThP;
function ThP(){
    clrscreen();
    document.querySelector(".thursdayP").style.display="block";
}
const friday=document.querySelector(".day6");
friday.onclick=FP;
function FP(){
    clrscreen();
    document.querySelector(".fridayP").style.display="block";
}
const saturday=document.querySelector(".day7");
saturday.onclick=SaP;
function SaP(){
    clrscreen();
    document.querySelector(".saturdayP").style.display="block";
}
function applyTheme(theme){
if(theme==="theme2"){
    document.querySelector("body").style.backgroundColor="mistyrose";
    document.querySelectorAll(".day1,.day2,.day3,.day4,.day4,.day5,.day6,.day7").forEach(day =>day.style.backgroundColor="lightcoral");
    document.querySelectorAll(".ent1,.ent2,.ent3,.ent4,.ent5,.ent6,.ent7").forEach(ent =>ent.style.backgroundColor="hotpink");
    document.querySelectorAll("#done1,#done2,#done3,#done4,#done5,#done6,#done7").forEach(done =>done.style.backgroundColor="hotpink");
    document.querySelectorAll("#hour,#task,#disc").forEach(one=>one.style.border="indianred solid");
}
else{
    document.querySelector("body").style.backgroundColor="lightgray";
    document.querySelectorAll(".day1,.day2,.day3,.day4,.day4,.day5,.day6,.day7").forEach(day =>day.style.backgroundColor="cadetblue");
    document.querySelectorAll(".ent1,.ent2,.ent3,.ent4,.ent5,.ent6,.ent7").forEach(ent =>ent.style.backgroundColor="darkturquoise");
    document.querySelectorAll("#done1,#done2,#done3,#done4,#done5,#done6,#done7").forEach(done =>done.style.backgroundColor="darkturquoise");
    document.querySelectorAll("#hour,#task,#disc").forEach(one=>one.style.border="teal solid");
}
}
const THP=document.querySelector(".theme,.theme2");
THP.onclick= function(){
if(this.classList.contains("theme")){
    this.style.backgroundColor="darkturquoise";
    this.classList.remove("theme");
    this.classList.add("theme2")
    applyTheme("theme2");
        localStorage.setItem("theme", "theme2");
}
else{
    this.style.backgroundColor="mistyrose";
    this.classList.remove("theme2");
    this.classList.add("theme");
    applyTheme("theme");
        localStorage.setItem("theme", "theme");
}
};
const list1=document.querySelector(".ent1");
list1.onclick=sundayL;
function sundayL(){
const H1=document.querySelector("#Hinp1").value;
const T1=document.querySelector("#Tinp1").value;
const D1=document.querySelector("#Dinp1").value;
if(!H1 || !T1 || !D1)return;
const L1=document.querySelector(".list1");
const body1=L1.querySelector("tbody");
const row1=document.createElement("tr");
row1.innerHTML=`
<td id="hour">${H1}</td>
<td id="task">${T1}</td>
<td id="disc">${D1}</td>
<td><button id="done1">done</button></td>
`;
const done1=row1.querySelector("#done1");
done1.onclick=()=>{
row1.style.textDecoration="line-through";
setTimeout(() => {
    row1.remove();
}, 2000);

}
L1.style.display="table";
body1.appendChild(row1);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp1").value="";
document.querySelector("#Tinp1").value="";
document.querySelector("#Dinp1").value="";
saveData(1);
}
const list2=document.querySelector(".ent2");
list2.onclick=mondayL;
function mondayL(){
    const H2=document.querySelector("#Hinp2").value;
    const T2=document.querySelector("#Tinp2").value;
    const D2=document.querySelector("#Dinp2").value;
    if(!H2 || !T2 || !D2)return;
    const L2=document.querySelector(".list2");
    const body2=L2.querySelector("tbody");
    const row2=document.createElement("tr");
row2.innerHTML=`
<td id="hour">${H2}</td>
<td id="task">${T2}</td>
<td id="disc">${D2}</td>
<td><button id="done2">done</button></td>
`;    
const done2=row2.querySelector("#done2");
done2.onclick=()=>{
    row2.style.textDecoration="line-through";
    setTimeout(() => {
       row2.remove(); 
    }, 2000);
}
L2.style.display="table";
body2.appendChild(row2);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp2").value="";
document.querySelector("#Tinp2").value="";
document.querySelector("#Dinp2").value="";
saveData(2);
}
const list3=document.querySelector(".ent3");
list3.onclick=tuesdayL;
function tuesdayL(){
const H3=document.querySelector("#Hinp3").value;
const T3=document.querySelector("#Tinp3").value;
const D3=document.querySelector("#Dinp3").value;
if(!H3 || !T3 || !D3)return;
const L3=document.querySelector(".list3");
const body3=L3.querySelector("tbody");
const row3=document.createElement("tr");
row3.innerHTML=`
<td id="hour">${H3}</td>
<td id="task">${T3}</td>
<td id="disc">${D3}</td>
<td><button id="done3">done</button></td>
`;
const done3=row3.querySelector("#done3");
done3.onclick=()=>{
    row3.style.textDecoration="line-through";
    setTimeout(() => {
        row3.remove();
    }, 2000);
}
L3.style.display="table";
body3.appendChild(row3);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp3").value="";
document.querySelector("#Tinp3").value="";
document.querySelector("#Dinp3").value="";
saveData(3);
}
const list4=document.querySelector(".ent4");
list4.onclick=wednesdayL;
function wednesdayL(){
const H4=document.querySelector("#Hinp4").value;
const T4=document.querySelector("#Tinp4").value;
const D4=document.querySelector("#Dinp4").value;
if(!H4 || !T4 || !D4)return;
const L4=document.querySelector(".list4");
const body4=L4.querySelector("tbody");
const row4=document.createElement("tr");
row4.innerHTML=`
<td id="hour">${H4}</td>
<td id="task">${T4}</td>
<td id="disc">${D4}</td>
<td><button id="done4">done</button></td>
`;
const done4=row4.querySelector("#done4");
done4.onclick=()=>{
    row4.style.textDecoration="line-through";
    setTimeout(() => {
        row4.remove();
    },2000);
}
L4.style.display="table";
body4.appendChild(row4);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp4").value="";
document.querySelector("#Tinp4").value="";
document.querySelector("#Dinp4").value="";
saveData(4);
}
const list5=document.querySelector(".ent5");
list5.onclick=thursdayL;
function thursdayL(){
    const H5=document.querySelector("#Hinp5").value;
    const T5=document.querySelector("#Tinp5").value;
    const D5=document.querySelector("#Dinp5").value;
 if(!H5 || !T5 || !D5)return;
 const L5=document.querySelector(".list5");
 const body5=L5.querySelector("tbody");
 const row5=document.createElement("tr");
 row5.innerHTML=`
 <td id="hour">${H5}</td>
 <td id="task">${T5}</td>
 <td id="disc">${D5}</td>
 <td><button id="done5">done</button></td>
 `;
 const done5=row5.querySelector("#done5");
 done5.onclick=()=>{
    row5.style.textDecoration="line-through";
    setTimeout(() => {
        row5.remove();
    }, 2000);
 }
 L5.style.display="table";
 body5.appendChild(row5);
 const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
 document.querySelector("#Hinp5").value="";
 document.querySelector("#Tinp5").value="";
 document.querySelector("#Dinp5").value="";
 saveData(5);
}
const list6=document.querySelector(".ent6");
list6.onclick=fridayL;
function fridayL(){
const H6=document.querySelector("#Hinp6").value;
const T6=document.querySelector("#Tinp6").value;
const D6=document.querySelector("#Dinp6").value;; 
if(!H6||!T6||!D6)return;
const L6=document.querySelector(".list6");
const body6=L6.querySelector("tbody");
const row6=document.createElement("tr");
row6.innerHTML=`
<td id="hour">${H6}</td>
<td id="task">${T6}</td>
<td id="disc">${D6}</td>
<td><button id="done6">done</button></td>
`;
const done6=row6.querySelector("#done6");
done6.onclick=()=>{
    row6.style.textDecoration="line-through";
    setTimeout(() => {
        row6.remove();
    }, 2000);
}
L6.style.display="table";
body6.appendChild(row6);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp6").value="";
document.querySelector("#Tinp6").value="";
document.querySelector("#Dinp6").value="";
saveData(6);
}
const list7=document.querySelector(".ent7");
list7.onclick=saturdayL;
function saturdayL(){
    const H7=document.querySelector("#Hinp7").value;
    const T7=document.querySelector("#Tinp7").value;
    const D7=document.querySelector("#Dinp7").value;
if(!H7||!T7||!D7)return
const L7=document.querySelector(".list7");
const body7=L7.querySelector("tbody");
const row7=document.createElement("tr");
row7.innerHTML=`
<td id="hour">${H7}</td>
<td id="task">${T7}</td>
<td id="disc">${D7}</td>
<td><button id="done7">done</button></td>
`;
const done7=row7.querySelector("#done7");
done7.onclick=()=>{
row7.style.textDecoration="line-through";
setTimeout(() => {
    row7.remove();
}, 2000);
}
L7.style.display="table";
body7.appendChild(row7);
const theme = THP.classList.contains("theme2") ? "theme2" : "theme";
applyTheme(theme);
document.querySelector("#Hinp7").value="";
document.querySelector("#Tinp7").value="";
document.querySelector("#Dinp7").value="";
saveData(7);
}
const sti=document.querySelector(".STI");
sti.onclick=function (){
    document.querySelector(".planners").style.display="none";
    document.querySelector(".stickers").style.display="block";
}
const stchoice=document.querySelectorAll(".img");
stchoice.forEach((sticker) => {
    sticker.addEventListener("click",() => {
        document.querySelector(".stickers").style.display="none";
        document.querySelector(".planners").style.display="block";
    const clone=sticker.cloneNode(true);
    clone.classList.add("img");
    clone.style.position="absolute";
    document.querySelector(".planners").appendChild(clone);
    draggable(clone);
        saveStickers();
    });
});
function draggable(note){
    let isDragging=false;
      let offsetX = 0;
      let offsetY = 0;

note.addEventListener("mousedown",(e)=>{
    isDragging=true;
  offsetX = e.clientX - note.offsetLeft;
  offsetY = e.clientY - note.offsetTop;
  });
document.addEventListener("mouseup",()=>{
    isDragging=false;
    saveStickers();
});
document.addEventListener("mousemove",(e)=>{
    if(isDragging){
    note.style.left = (e.clientX - offsetX) + "px";
    note.style.top = (e.clientY - offsetY) + "px";
}
});
  note.addEventListener("dblclick", () => {
    note.remove();
    saveStickers();
  });

}
function saveData(dayNum){
    const table=document.querySelector(`.list${dayNum} tbody`);
    const rows=Array.from(table.querySelectorAll("tr")).map(row=>{
                return {
            hour: row.children[0].textContent,
            task: row.children[1].textContent,
            desc: row.children[2].textContent
        };
    });
    localStorage.setItem(`plannerData${dayNum}`,JSON.stringify(rows));
}
function loadData(dayNum) {
    const data = JSON.parse(localStorage.getItem(`plannerData${dayNum}`) || "[]");
    const table = document.querySelector(`.list${dayNum} tbody`);
    table.innerHTML = "";

    data.forEach((rowData) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td id="hour">${rowData.hour}</td>
            <td id="task">${rowData.task}</td>
            <td id="disc">${rowData.desc}</td>
            <td><button id="done${dayNum}">done</button></td>
        `;
        const doneBtn = row.querySelector(`#done${dayNum}`);
        doneBtn.onclick = () => {
            row.style.textDecoration = "line-through";
            setTimeout(() => {
                row.remove();
                saveData(dayNum); // Save after removing
            }, 2000);
        };
        table.appendChild(row);
    });

    const listTable = document.querySelector(`.list${dayNum}`);
    if (data.length > 0) listTable.style.display = "table";
}
window.onload = () => {
    for (let i = 1; i <= 7; i++) {
        loadData(i);
    }
    const savedTheme = localStorage.getItem("theme") || "theme";
THP.classList.remove("theme", "theme2");
THP.classList.add(savedTheme);
applyTheme(savedTheme);
loadStickers();
};

function saveStickers(){
    const stickers=document.querySelectorAll(".planners .img");
    const stickerData=[];
    stickers.forEach(st=>{
stickerData.push({
        src: st.src,
        left: st.style.left,
        top: st.style.top
});
    });
    localStorage.setItem("stickers",JSON.stringify(stickerData));
}

function loadStickers() {
    const stickerData = JSON.parse(localStorage.getItem("stickers") || "[]");

    stickerData.forEach(data => {
        const img = document.createElement("img");
        img.src = data.src;
        img.classList.add("img");
        img.style.position = "absolute";
        img.style.left = data.left;
        img.style.top = data.top;
        document.querySelector(".planners").appendChild(img);
        draggable(img);
    });
}
