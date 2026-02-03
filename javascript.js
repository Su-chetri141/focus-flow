const bar = document.getElementById('bar');
const nav = document.getElementById('hori-ul');
const close = document.getElementById('close');

  bar.addEventListener('click', () => {
      nav.classList.add('active');
      close.classList.add('active');

  });
    close.addEventListener('click', () => { 

        nav.classList.remove('active');
    });