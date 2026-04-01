onload = () =>{
        document.body.classList.remove("container");
};

// ===== TYPEWRITER WAIT UNTIL FLOWER FINISH =====

setTimeout(() => {

  const el = document.getElementById("typewriter");
  el.style.opacity = "1"; // muncul setelah bunga selesai

  const text =
`My dear Uyel,

This door closing doesn't mean your story ends here. Don't forget to take a little rest, breathe, then keep going again. Your effort will find the right place someday, keep studying and keep believing sayang.`;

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