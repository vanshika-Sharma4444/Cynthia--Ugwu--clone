
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
function firstPageAnim(){
    var tl = gsap.timeline();
    tl.from("#nav", {
        y: -10,
        opacity:0,
        duration:1.5,
        ease:"expo.inOut"

    })
    .to('#heading h1', {
        y: 0,
        opacity: .6,
        duration:2,
        ease:"expo.inOut",
        delay: -1,
        stagger: .2 /*delay*/

    })
    .to('#heading h5', {
        y: 0,
        opacity: 1,
        duration:2,
        ease:"expo.inOut",
        delay: -1,
        stagger: .2

    }, 0)
    .from("#herofooter", {
        y: -10,
        opacity:0,
        duration:1.5,
        delay: -1,  
        ease:"expo.inOut"

    })
}
function positionDesigner() {
    const productElem = document.querySelector('#heading .bounding h1');
    const designerElem = document.querySelector('.blocktext .bounding h1');
    if (productElem && designerElem) {
        // Create a temporary span to measure text width
        const tempSpan = document.createElement('span');
        tempSpan.style.fontSize = window.getComputedStyle(productElem).fontSize;
        tempSpan.style.fontFamily = window.getComputedStyle(productElem).fontFamily;
        tempSpan.style.visibility = 'hidden';
        tempSpan.textContent = 'PR';
        document.body.appendChild(tempSpan);
        const prWidth = tempSpan.offsetWidth;
        document.body.removeChild(tempSpan);
        
        designerElem.style.marginLeft = `${prWidth + 30}px`;
    }
}
var timeout;

function circleclosest(){
    var xscale= 1;
    var yscale= 1;

    var xprev=0;
    var yprev=0;
    window.addEventListener('mousemove', function(dets){
       /*clientx any value wedont know*/
       clearTimeout(timeout)
         xscale=(gsap.utils.clamp(.8,1.2,dets.clientX-xprev));
       yscale=(gsap.utils.clamp(.8,1.2, dets.clientY-yprev));

       
    xprev = dets.clientX;
       yprev = dets.clientY;

       circleMouseFollower(xscale , yscale);
       timeout= setTimeout(function () {
         document.querySelector('#minicircle').style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;



       },100);

      
       
      
      });
    }

function circleMouseFollower(xscale,yscale){
    window.addEventListener('mousemove', function(dets){
      document.querySelector('#minicircle').style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;


        
})
}

circleclosest();

firstPageAnim();
positionDesigner();

var elems = document.querySelectorAll(".elem");
var elemimage = document.querySelectorAll(".elem img");

elems.forEach(function(ele) {
    ele.addEventListener("mouseenter", function() {
        gsap.to(this.querySelector("img"), {
            opacity: 1,
            duration: 0.5
        });
    });
    ele.addEventListener("mouseleave", function() {
        gsap.to(this.querySelector("img"), {
            opacity: 0,
            duration: 0.5
        });
    });
    ele.addEventListener("mousemove", function(dets) {
        gsap.to(this.querySelector("img"), {
            left: dets.clientX - (this.getBoundingClientRect().left) - 100,
            top: dets.clientY - (this.getBoundingClientRect().top) - 100,
            /* pic ekk bounding tak hi rhe */
            duration: 0.5
        });
    });
});

window.addEventListener('load', function() {
    scroll.update();
});
/* process- teeno element ko select karo ,uske baad
 teeno par ek mousemove lagayo ,
jab mousemove ho toh ye pta kro ki mouse kaha par hai,
jiska matlab hai clientx aur clienty ki value milegi ,
abb mouse ki x y position ke bdle uss image 
ko show kro and us image ko move karo,move karte bakt rotate kro ,
and jaise  mouse tez chalega waise rotation bhi tez ho jaye




lekin image ka center mouse ke sath hona chahiye
 isliye 100 minus karna hoga */
