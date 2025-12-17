function findUs(){

     var tl = new TimelineMax({
          repeat:-1, 
          repeatDelay:0.5
     });
     
     tl.staggerFrom(".contactbannerwords", 1.5, {
          top:50, 
          opacity:0, 
          delay:0.5, 
          ease: Elastic.easeOut.config(0.9, 0.45)
     }, 0.6);
     tl.staggerTo(".contactbannerwords", 1, {
          top:20, 
          opacity:0, 
          delay:2, 
          ease:Power4.easeIn
     },0.1);
}

findUs();

