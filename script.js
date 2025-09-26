document.getElementById('previewButton').addEventListener('click', function() {
  var rotulo = document.getElementById('rotulo').value;
  var titulo = document.getElementById('titulo').value;
  var sub = document.getElementById('sub').value;
  var imageUrl = document.getElementById('image_url').value;
  var imageFile = document.getElementById('image_file').files[0];

  document.getElementById('rectNar2img2').textContent = rotulo;
  document.getElementById('titulo3').textContent = titulo;
  document.getElementById('tituloSub').textContent = sub;

  const box = document.getElementById('imagen3');

  if (imageFile) {
    var reader = new FileReader();
    reader.onload = function(e) {
      box.style.backgroundImage = 'url(' + e.target.result + ')';
      box.style.backgroundPosition = '50% center'; // ⬅️ inicia centrado
    };
    reader.readAsDataURL(imageFile);
  } else if (imageUrl) {
    box.style.backgroundImage = 'url(' + imageUrl + ')';
    box.style.backgroundPosition = '50% center';   // ⬅️ inicia centrado
  }
});


document.getElementById('downloadButton').addEventListener('click', async function () {
  const node = document.getElementById('imagen3');

  // Asegura tamaño fijo en CSS: #imagen3 { width:1080px; height:1350px; }
  try {
    const canvas = await html2canvas(node, {
  useCORS: true,
  allowTaint: false,
  backgroundColor: '#fff',   // ✅ blanco
  scale: 2,
  scrollX: 0,
  scrollY: 0
});
canvas.toBlob(b => { /* … */ }, 'image/jpeg', 0.95);

    // Mejor que dataURL directo: toBlob + ObjectURL (memoria y compat)
    canvas.toBlob(function (blob) {
      const url  = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'imagen-1080x1350.jpg';
      document.body.appendChild(link); // necesario en Safari/iOS
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }, 'image/jpeg', 0.95);

  } catch (e) {
    console.error(e);
    alert('No se pudo exportar. Si usaste imagen por URL, puede ser CORS. Probá subir el archivo.');
  }
});

// === Arrastre horizontal para cover (cambia background-position-x) ===
(function setupHorizontalDrag(){
  const box = document.getElementById('imagen3');

  // Estado de drag
  const drag = {
    active: false,
    lastX: 0,
    offsetX: 50 // porcentaje 0..100; 50 = centrado
  };

  function clamp(v, min, max){ return Math.min(max, Math.max(min, v)); }
  function applyPosition(){
    box.style.backgroundPosition = drag.offsetX + '% center';
  }

  // Mouse
  box.addEventListener('mousedown', (e)=>{
    drag.active = true;
    drag.lastX = e.clientX;
    box.classList.add('dragging');
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e)=>{
    if(!drag.active) return;
    const dx = e.clientX - drag.lastX;
    drag.lastX = e.clientX;
    const deltaPct = (dx / box.clientWidth) * 100;
    drag.offsetX = clamp(drag.offsetX + deltaPct, 0, 100);
    applyPosition();
  });
  window.addEventListener('mouseup', ()=>{
    drag.active = false;
    box.classList.remove('dragging');
  });

  // Touch
  box.addEventListener('touchstart', (e)=>{
    drag.active = true;
    drag.lastX = e.touches[0].clientX;
    box.classList.add('dragging');
  }, { passive: false });
  window.addEventListener('touchmove', (e)=>{
    if(!drag.active) return;
    const x = e.touches[0].clientX;
    const dx = x - drag.lastX;
    drag.lastX = x;
    const deltaPct = (dx / box.clientWidth) * 100;
    drag.offsetX = clamp(drag.offsetX + deltaPct, 0, 100);
    applyPosition();
    e.preventDefault();
  }, { passive: false });
  window.addEventListener('touchend', ()=>{
    drag.active = false;
    box.classList.remove('dragging');
  });

  // Cada vez que se hace “Previsualizar”, re-centra si no hay drag previo:
  document.getElementById('previewButton').addEventListener('click', ()=>{
    // si querés que conserve el último offset, comentá estas dos líneas:
    drag.offsetX = 50;
    applyPosition();
  });
})();
