 function openSidebar() {
    document.getElementById('sidebar').classList.add('show');
    document.getElementById('overlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('show');
    document.getElementById('overlay').classList.remove('show');
    document.body.style.overflow = '';
  }

  function toggleSubMenu(el, e) {
    e.preventDefault();
    const sub = el.nextElementSibling;
    sub.classList.toggle('open');
    el.classList.toggle('open');
  }