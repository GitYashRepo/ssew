function cursor(){
     var cursor = document.querySelector("#cursor");
     var cursorPos = { x: 0, y: 0 };
     
     document.addEventListener("mousemove", (e) => {
       cursorPos.x = e.clientX;
       cursorPos.y = e.clientY;
     
       cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
     });

     document.querySelector(".right").addEventListener("mouseenter",function(){
      cursor.style.display = "none";
     })
     document.querySelector(".right").addEventListener("mouseleave",function(){
      cursor.style.display = "block";
     })
    }
cursor();