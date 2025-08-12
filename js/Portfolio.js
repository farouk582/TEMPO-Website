var a = document.getElementsByClassName('A')
var b = document.getElementsByClassName('B')
var p = document.getElementsByClassName('P')
document.getElementById('b1').addEventListener('click', function () {
  for (var i = 0; i < a.length; i++) {
    p[i].style.display = "block";
    a[i].style.display = "block";
    b[i].style.display = "block";
  }


})
document.getElementById('b2').addEventListener('click', function () {
  for (var i = 0; i < a.length; i++) {
    p[i].style.display = "none";
    a[i].style.display = "block";
    b[i].style.display = "none";
  }


})
document.getElementById('b3').addEventListener('click', function () {
  for (var i = 0; i < a.length; i++) {
    p[i].style.display = "block";
    a[i].style.display = "none";
    b[i].style.display = "none";
  }


})
document.getElementById('b4').addEventListener('click', function () {
  for (var i = 0; i < a.length; i++) {
    p[i].style.display = "none";
    a[i].style.display = "none";
    b[i].style.display = "block";
  }


})



var buttons = document.querySelectorAll(".btn-port");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    buttons.forEach(function (b) {
      b.classList.remove("Active");
    });
    this.classList.add("Active");
  });
});
var imgZoom = Array.from(document.querySelectorAll('.iteam-port img'))
var zoomBox = document.querySelector('.zoom-in');
var magn = document.getElementsByClassName('fa-magnifying-glass-plus');
for (var i = 0; i < magn.length; i++) {
  magn[i].addEventListener('click', function (eventinfo) {
    zoomBox.style.display = "flex";
    var item = eventinfo.target.closest('.iteam-port');
    var imgSrc = item.querySelector('img').getAttribute('src');
    var title = item.querySelector('h4').innerText;


    zoomBox.querySelector('img').setAttribute('src', imgSrc);
    zoomBox.querySelector('h3').innerText = title;
    imgIndex(imgSrc);

  })
}

document.querySelector('.fa-close').addEventListener('click', function () {
  zoomBox.style.display = "none";
})
var superI;
function imgIndex(imgurl) {
var i;
  for (i = 0; i < imgZoom.length; i++) {
    var ind = imgZoom[i].getAttribute('src')
    if (imgurl == ind) {
      break;
    }
  }
  superI=i;

}
console.log(imgZoom)
document.querySelector('.arrow-rightt').addEventListener('click',function () {
  console.log(superI)
  superI++
  if (superI >= imgZoom.length) { superI = 0 }
  console.log(superI)
  var imgsrc = imgZoom[superI].getAttribute('src')
  var item = imgZoom[superI].closest('.iteam-port');
  var title = item.querySelector('h4').innerText;

  zoomBox.querySelector('img').setAttribute('src', imgsrc);
  zoomBox.querySelector('h3').innerText = title;

})
document.querySelector('.fa-arrow-left').addEventListener('click',function () {
  console.log(superI)
  superI--
  if (superI <= -1) { superI = imgZoom.length-1 }
  console.log(superI)
  var imgsrc = imgZoom[superI].getAttribute('src')
  var item = imgZoom[superI].closest('.iteam-port');
  var title = item.querySelector('h4').innerText;

  zoomBox.querySelector('img').setAttribute('src', imgsrc);
  zoomBox.querySelector('h3').innerText = title;

})
window.addEventListener('scroll', function(){
  let nav=document.getElementById('navbar')
  if(this.window.scrollY>100){
    
    nav.style.background="rgba(0, 0, 0, 0.623)"
     }else{
      nav.style.background='transparent'
    }
 
})
window.addEventListener('scroll', function(){
  let up=document.getElementById('arrow-up')
  let total=(this.document.body.scrollHeight-this.window.innerHeight)/2
  if(this.window.scrollY>=total){
    
    up.style.display='flex'
     }else{
      up.style.display='none'
      
    }
 
})