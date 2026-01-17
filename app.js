let url="http://universities.hipolabs.com/search?name=india&state=";
let btn=document.querySelector("button");
btn.addEventListener("click",async function(){
    let state=document.querySelector("input").value;
    let collArr=await getColleges(state);
    showColleges(collArr);
});
async function getColleges(state){
    try{
        let res=await axios.get(url+state);
        return res.data;
    }
    catch(e){
        console.log("error :",e);
        return [];
    }
}
function showColleges(collArr){
    let output=document.getElementById("output");
    output.innerHTML="";
    for(col of collArr){
        console.log(col.name);
        let li=document.createElement("li");
        li.innerText=col.name;
        output.appendChild(li);
    }
}