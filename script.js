var productBtn = document.querySelector("#product")
var productDiv = document.querySelector("#product-page")

var flag=0

productBtn.addEventListener("click",function(){
    if(flag==0){
    productDiv.style.display='flex'
    flag=1
}
  else{
    productDiv.style.display='none'
    flag=0
  }
})

var AboutBtn=document.querySelector("#About")
var Aboutpage=document.querySelector("#About-page")
  
 var flag=0

AboutBtn.addEventListener("click",function(){
  if(flag==0){
    Aboutpage.style.display='flex'
    flag=1
  }
  else{
    Aboutpage.style.display='none'
    flag=0
  }
})

var userBtn=document.querySelector("#user")
var userpage=document.querySelector("#user-page")
  
 var flag=0

userBtn.addEventListener("click",function(){
  if(flag==0){
    userpage.style.display='flex'
    flag=1
  }
  else{
    userpage.style.display='none'
    flag=0
  }
})



gsap.to("#child-scroll",{
  transform:'translateX(-100%)',
  duration:15,
  ease:'none',
  repeat:-1
})

var heroines=document.querySelectorAll("#heroine")
var selectedVideo=document.querySelector("#side-video")

var video=''

heroines.forEach(function(elem){
   elem.addEventListener("mouseenter",function(){
    video=elem.getAttribute('data-video')
    selectedVideo.setAttribute('src',video)
   })
})


var heroines=document.querySelectorAll("#heroine")
var selectText=document.querySelector("#side-text")

var text=''

heroines.forEach(function(elem){
  elem.addEventListener('mouseenter',function(){
    text=elem.getAttribute('data-text')
    selectText.setAttribute(p,text)
  })
})



var swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
}); 