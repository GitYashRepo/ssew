const dealsIn = [
     {
          "image":"../../images/DealsIn/HopperDryer.jpeg",
          "title":"Hooper Dryer",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/GrinderCutter.jpeg",
          "title":"Grinding Cutter",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/AutoLoader.jpeg",
          "title":"Auto Loader",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/HydraulicPumps&Valves.jpeg",
          "title":"Hydraulic Pumps & Valves",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/mica.jpeg",
          "title":"Mica Ceramic",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/Mixture.jpeg",
          "title":"Mixture",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/waterManifold.jpeg",
          "title":"Water Manifold",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/MouldTemp.jpeg",
          "title":"Mould Temprature Controll",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/AutoLubricationSystem.jpeg",
          "title":"Automatic Lubrication System",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/plcController1.jpg",
          "title":"PLC Controller",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/PLCController2.jpeg",
          "title":"PLC Controller",
          "details":"",
     },
     {
          "image":"../../images/DealsIn/HRTCController.jpeg",
          "title":"HRTC Controller",
          "details":"",
     },
]



const categories = [...new Set(dealsIn.map((item) => { return item }))]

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

     dealsIn.map((e)=>{
          const nameofprod = e.title;
          document.querySelector(".getknowaboutit").addEventListener("click",function(){
               window.location.href = `https://wa.me/919136199725?text=Hii..Can I buy ${nameofprod}...!`
          });
     });

     

     