const navbar = ()=>{
     return(
          `
        <div class="navbar">
          <div class="site-logo"><img src="../images/logonavssew.png" alt=""></div>
          <div class="menu-toggle">
            <div id="menu-toggle-btn">
              <span></span>
            </div>
          </div>
        </div>
        
        <div id="nav-container">
          <div class="nav">
            <div class="col flex">
              <div class="nav-logo"><img src="../images/ssewmainlogo.png" alt=""></div>
              <div class="nav-socials">
                <a href="https://www.facebook.com/profile.php?id=61557445517888">FaceBook</a>
                <a href="https://wa.me/919136199725?text=Hii..Sir,">WhatsApp</a>
              </div>
            </div>
            <div class="col columlink">
              <div class="nav-link">
                <a href="./index.html">Home</a>
                <div class="nav-item-wrapper"></div>
              </div>
              <div class="nav-link">
                <a href="./about.html">About</a>
                <div class="nav-item-wrapper"></div>
              </div>
              <div class="nav-link">
                <a href="./service.html">Services</a>
                <div class="nav-item-wrapper"></div>
              </div>
              <div class="nav-link">
                <a href="./dealsIn.html">Deals In</a>
                <div class="nav-item-wrapper"></div>
              </div>
              <div class="nav-link">
                <a href="./contact.html">Contact</a>
                <div class="nav-item-wrapper"></div>
              </div>
            </div>
          </div>
          <div class="nav-footer">
            <div class="links">
              <a href="#"></a>
            </div>
            <div class="contact">
              <a href="#">shreesaiengineering100@gmail.com</a>
            </div>
          </div>
        </div>
        `
     )
}

export default navbar;