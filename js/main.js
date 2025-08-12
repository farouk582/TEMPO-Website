// function displayAna(){
//     var div=document.getElementById('div');
//     var aro=document.getElementById('aro');
// var answer =document.getElementById('ans');
// var ques=document.getElementById('ques');
// answer.style.display ='block';
// aro.style.rotate ="90deg";
// div.style.borderColor='rgb(228, 60, 92)';
// ques.style.color='rgb(228, 60, 92)';
// aro.style.color='rgb(228, 60, 92)';
//   div.style.transition = "all 5s";


// }
// var toggled = false;

//  var div=document.getElementById('div');
//  var aro=document.getElementById('aro');
// var answer =document.getElementById('ans');
// var ques=document.getElementById('ques');
// aro.onclick = function() {
//     if (!toggled) {
     
// answer.style.display ='block';
// aro.style.rotate ="90deg";
// div.style.borderColor='rgb(228, 60, 92)';
// ques.style.color='rgb(228, 60, 92)';
// aro.style.color='rgb(228, 60, 92)';
// //   div.style.transition = "all 3s";
//     } else {
//      answer.style.display ='none';
// aro.style.rotate ="0deg";
// div.style.borderColor='rgb(218, 214, 214)';
// ques.style.color='rgb(0,0,0)';
// aro.style.color='rgb(0,0,0)';

//     }
//     toggled = !toggled; 
//   };
var items = document.querySelectorAll('.quesansdiv');

items.forEach(function(div) {
  var aro = div.querySelector('.arrow');
  var answer = div.querySelector('.answer');
  var ques = div.querySelector('.ques');

  var toggled = false;

  aro.onclick = function() {
    if (!toggled) {
       answer.style.display = 'block';
  aro.style.transform = "rotate(90deg)";
  div.style.borderColor = 'rgb(228, 60, 92)';
  ques.style.color = 'rgb(228, 60, 92)';
  aro.style.color = 'rgb(228, 60, 92)';
    } else {
     answer.style.display = 'none';
  aro.style.transform = "rotate(0deg)";
  div.style.borderColor = 'rgb(218, 214, 214)';
  ques.style.color = 'rgb(0,0,0)';
  aro.style.color = 'rgb(0,0,0)';
    }

    toggled = !toggled;
  };
});

