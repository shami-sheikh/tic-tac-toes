// let btn = document.querySelector('.btn');
// btn.style.background = 'green';
// btn.style.color = 'pink';
// document.body.prepend(btn);
// let btn= document.querySelector('.btn')
// let currbtn='light';
// btn.onclick=()=>{
//     if(currbtn==='light'){
//         currbtn='dark';
//         document.body.style.backgroundColor='black'
//         document.body.style.color='white'
//     }else{
//         currbtn='light'
//         document.body.style.backgroundColor='white'
//         document.body.style.color='black'

//     }
// }
// let btn= document.querySelector('.btn')
// let currbtn='light';
// btn.addEventListener('click',()=>{
//     if(currbtn==='light'){
//        currbtn='dark';
//        document.body.style.backgroundColor='black'
//        document.body.style.color='white'
//        }else{
//           currbtn='light';
//        document.body.style.backgroundColor='white'
//        document.body.style.color='black'
//        }
// })
let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('.reset');
let winmsg =document.querySelector('.msg');
let gamebtn=document.querySelector('.newgame')
let msgcontainer=document.querySelector('.msgcontainer')
let turnO = true;
const winpatern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turnO) {

            box.innerText = 'O'
            turnO = false;
        } else {
            turnO = true;
            box.innerText = 'X';
        }
        box.disabled = true;
        checkwinner();
    });
});
let disbox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const showwinner =(winner)=>{
winmsg.innerText=`congratulation, winner is ${winner}`
msgcontainer.classList.remove('hide')
disbox();

}
const checkwinner = () => {
    for (let petern of winpatern) {
       

      let pos1= boxes[petern[0]].innerText;
      let pos2=boxes[petern[1]].innerText;
      let pos3= boxes[petern[2]].innerText;
      if(pos1!='' && pos2 !== '' && pos3 != ''){
        if(pos1===pos2 && pos2===pos3){
            console.log('winner',pos1);
            showwinner(pos1);
        }
      }
    }
};
const resetbtn =()=>{
turnO = true;
enbox ();
msgcontainer.classList.add('hide')
}
let enbox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
gamebtn.addEventListener('click', resetbtn);
reset.addEventListener('click', resetbtn);
