let h5 = document.querySelector("h5");
let btn = document.querySelector("#add")
// let remove = document.querySelector("#remove")
let check = 0;

btn.addEventListener("click", function(){
  if(check == 0){
 h5.innerHTML = "friends"
 h5.style.color = "green"
 btn.innerHTML = "remove friends"
 btn.style.backgroundColor = "red"
 check = 1;
  } else{
    h5.innerHTML = "stanger"
 h5.style.color = "red"
 btn.innerHTML = "add friends"
 btn.style.backgroundColor = "green"
 check = 0;
  }

})
// remove.addEventListener("click" , function(){
//   h5.innerHTML = "Stangers"
//   h5.style.color = "red"
// })