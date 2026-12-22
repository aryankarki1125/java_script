 const button = document.getElementById('submit');
 button.textContent = "Click to submit";
 function buttonclick(){
   alert("button clicked");
 }
 button.addEventListener('click',buttonclick);