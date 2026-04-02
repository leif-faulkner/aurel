onload = () =>{
        document.body.classList.remove("container");
};

// ===== TYPEWRITER WAIT UNTIL FLOWER FINISH =====

setTimeout(() => {

  const el = document.getElementById("typewriter");
  el.style.opacity = "1"; // muncul setelah bunga selesai

  const text =
`My dear Uyel,

Idk why but lately i keep catching myself smiling at my phone like an idiot because of you wkwkwk. I just wanna say thank you for existing in my life. For your random stories, your moods, your little habits. You make my days feel lighter, even when we don’t talk much, just knowing you’re there is enough to calm my brain. I’m really lucky to have you, uyel. Please remember, this door closing doesn't mean your story ends here. Don't forget to take a little rest, breathe, then keep going again. Your effort will find the right place someday, keep studying and keep believing sayang.`;

  let i = 0;
  const speed = 45;

  function typing(){
    if(i < text.length){
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();

}, 9000); // ⬅️ tunggu bunga selesai (ini kuncinya)
