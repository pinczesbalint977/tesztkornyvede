  /*function toggleMenu() {
    document.getElementById('menu').classList.toggle('active');
  }

  function openSubmenu(event, submenuId) {
    if (window.innerWidth <= 768) {
      event.preventDefault();
      document.getElementById(submenuId).classList.toggle('active');
    }
  }


  function openSubmenu(id) {
  const submenu = document.getElementById(id);
  submenu.classList.toggle('active');
}

  function closeSubmenu(submenuId) {
    document.getElementById(submenuId).classList.remove('active');
  }



  



// Mobilon második szint nyitása kattintással
document.querySelectorAll('.submenu > li > a').forEach(link => {
  link.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
      const nextMenu = this.nextElementSibling;
      if (nextMenu && nextMenu.classList.contains('submenu')) {
        e.preventDefault();
        nextMenu.classList.toggle('open'); // saját class, nem az "active"
      }
    }
  });
});*/

// Hamburger menü nyitása/zárása
function toggleMenu() {
  document.getElementById('menu').classList.toggle('active');
}

// Submenu toggle mobilon minden menüpontnál, ahol van submenu
document.querySelectorAll('.menu li a').forEach(link => {
  link.addEventListener('click', function(e) {
    const submenu = this.nextElementSibling;

    // Csak mobilon
    if (window.innerWidth <= 768 && submenu && submenu.classList.contains('submenu')) {
      e.preventDefault(); // ne navigáljon sehová

      // Toggle-oljuk a submenu-t
      submenu.classList.toggle('active');
    }
  });
});

// CSS-hez: .submenu alapból rejtve, .active állapotban látható









