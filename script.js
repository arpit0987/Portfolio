const typingText = document.querySelector('.typing');

const words = [
  'Web Developer',
  'Java Programmer',
  'DSA Enthusiast',
  'Tech Explorer'
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

  const currentWord = words[wordIndex];

  if(!deleting){

    typingText.textContent = currentWord.substring(0,charIndex++);

    if(charIndex > currentWord.length){
      deleting = true;
      setTimeout(typeEffect,1000);
      return;
    }

  }else{

    typingText.textContent = currentWord.substring(0,charIndex--);

    if(charIndex < 0){
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

if(typingText){
  typeEffect();
}