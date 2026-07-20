const envelope = document.getElementById('envelope');
const fullLetter = document.getElementById('fullLetter');
const closeBtn = document.getElementById('closeBtn');

let isOpen = false;

function openLetter(){
  if (isOpen) return;
  isOpen = true;
  envelope.classList.add('open');
  envelope.setAttribute('aria-label', 'Letter is open');
  setTimeout(()=>{
    fullLetter.classList.add('show');
  }, 950);
}

function closeLetter(){
  if (!isOpen) return;
  isOpen = false;
  fullLetter.classList.remove('show');
  envelope.setAttribute('aria-label', 'Open the envelope to read your letter');
  setTimeout(()=>{
    envelope.classList.remove('open');
  }, 400);
}

envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    openLetter();
  }
});

closeBtn.addEventListener('click', (e)=>{
  e.stopPropagation();
  closeLetter();
});

fullLetter.addEventListener('click', closeLetter);