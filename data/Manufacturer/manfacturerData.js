const manufacturingDara = [
     {
          "image":"../../images/manufacturerImages/bimettalicNitrideScrew.jpeg",
          "title":"Bimetallic & Nitride Screw",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/BNBarrelScrewSet.png",
          "title":"Bimetallic & Nitride Barrel Screw Set",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/toggleTieBar.jpeg",
          "title":"Toggle Tie Bar",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/RubberMouldingBarrelScrew.jpeg",
          "title":"Rubber Moulding Barrel Screw Set",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/BarrelHead&Nozzle.jpeg",
          "title":"Barrel Head & Nozzle",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/Ring&PlungerSet.jpeg",
          "title":"Ring & Plunger Set",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/cutterBlades.jpeg",
          "title":"Cutter Blades",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/HeatExchangers.jpeg",
          "title":"Heat Exchangers",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/ToggleSet.jpeg",
          "title":"Toggle Set",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/HopperMagnets.jpeg",
          "title":"Hopper Magnets",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/TogglePin.jpeg",
          "title":"Toggle Pin",
          "details":"",
     },
     {
          "image":"../../images/manufacturerImages/HydraulicCylinder.jpeg",
          "title":"Hydraulic Cylinder",
          "details":"",
     },
]



const categories = [...new Set(manufacturingDara.map((item) => { return item }))]

        document.querySelector('#searchBar').addEventListener('keyup', (e) => {
            const searchData = e.target.value.toLowerCase();
            const filteredData = categories.filter((item) => {
                return (
                    item.title.toLowerCase().includes(searchData)
                );
            });
            displayItem(filteredData);
        });

        const displayItem = (items) => {
            document.getElementById('root').innerHTML = items.map((item) => {
                var { image, title, details } = item;
                
                return (
                    `<div class='box'>
                        <div class='img-box'>
                            <img class='images' src=${image}></img>
                        </div> 
                        <div class='bottom'>
                            <p class="nameofp">${title}</p>
                            <h2>${details}</h2>
                        <button class="getknowaboutit">Get More Info</button>
                        </div>
                    </div>`
                )
            }).join('')
            
        };
        displayItem(categories);

        manufacturingDara.map((e)=>{
          const nameofprod = e.title;
          document.querySelector(".getknowaboutit").addEventListener("click",function(){
               window.location.href = `https://wa.me/919136199725?text=Hii..Can I buy ${nameofprod}...!`
          })
     })

     

     






// manufacturingDara.forEach((el)=>{
//      let card = document.createElement("div");
//      card.setAttribute("id","Card");
   
   
//      let upperdiv = document.createElement("div");
//      upperdiv.setAttribute("id","UpperDiv");
//      let image = document.createElement("img");
//      image.setAttribute("id","Img");
//      image.src = el.img;
//      upperdiv.append(image);
   
//      let lowerDiv = document.createElement("div");
//      lowerDiv.setAttribute("id","LowerDiv");
   
//      let nameDiv = document.createElement("div");
//      nameDiv.setAttribute("id","NameDiv");
//      let name = document.createElement("p");
//      name.setAttribute("id","Name");
//      name.innerText = el.name;
//      nameDiv.append(name);

//      let detailsDiv = document.createElement("div");
//      detailsDiv.setAttribute("id","details");
//      let det = document.createElement("p");
//      det.setAttribute("id","details");
//      det.innerText = el.details;
//      detailsDiv.append(det);   
//      let nameofp = el.name;

   
//      card.addEventListener("click",function(e){
//       window.location.href = `https://wa.me/{phno}?text=Hello Mam!!, I want to Buy ${nameofp}`;
//      })
//      lowerDiv.append(nameDiv,detailsDiv);
//      card.append(upperdiv,lowerDiv);
//      document.querySelector(".manufactureInContainer").append(card);
// })