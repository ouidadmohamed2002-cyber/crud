var array=[{fullname:'sara'},{fullname:'saraaza'},{fullname:'ahmed'},{fullname:'inas'},{fullname:'sara'},{fullname:'amina'}]

function add(){
    array[array.length]={fullname:document.getElementById('fullname').value}
    read();
}
function read(){

    document.getElementById('tablebody').innerHTML=''

    for(var index=0;index < array.length;index++){
    document.getElementById('tablebody').innerHTML+=`<tr>
                <td>${array[index].fullname}</td>
                <td><button onclick='update(${index})'>update</button></td>
                <td><button onclick ='Delete(${index})'>delete</button></td>
            </tr>`
}
}
function update(index){
    array[index].fullname=prompt('what is you name again');
    read();
}
function Delete(index){
    array.splice(index,1);
    read();
    }