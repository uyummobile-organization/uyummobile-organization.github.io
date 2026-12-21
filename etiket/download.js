(() => {
  const button = document.getElementById('etiket-indir');
  const status = document.getElementById('etiket-durum');
  const base = new URL('.', document.currentScript.src);
  if (!button || !status) return;
  let busy = false;
  button.addEventListener('click', async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    button.setAttribute('aria-busy', 'true');
    try {
      status.textContent = 'Kurulum dosyası hazırlanıyor…';
      const response = await fetch(new URL('paket.json', base), {cache:'no-cache'});
      if (!response.ok) throw Error();
      const info = await response.json();
      const chunks = [];
      let received = 0;
      for (const part of info.parts) {
        const url = new URL(part.file, base);
        url.searchParams.set('v', part.sha256.slice(0, 16));
        const res = await fetch(url);
        if (!res.ok) throw Error();
        const bytes = await res.arrayBuffer();
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
        if (hex !== part.sha256) throw Error();
        chunks.push(bytes);
        received += bytes.byteLength;
        status.textContent = 'İndirilen ve doğrulanan kısım %' + Math.round(100 * received / info.size);
      }
      if (!received || received !== info.size) throw Error();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob(chunks, {type:'application/octet-stream'}));
      link.download = 'UyumsoftLabelSetup.exe';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 120000);
      status.textContent = 'Dosya hazır. İndirme başlamadıysa ';
      link.textContent = 'kaydetmek için tıklayın';
      status.appendChild(link);
      setTimeout(() => { if (link.isConnected) status.textContent = 'Tekrar indirmek için kurulum düğmesini kullanın.'; }, 119000);
    } catch {
      status.textContent = 'Paket indirilemedi veya doğrulanamadı. Bağlantınızı kontrol edip sayfayı yenileyin ve tekrar deneyin.';
    } finally {
      busy = false;
      button.removeAttribute('aria-busy');
    }
  });
})();
