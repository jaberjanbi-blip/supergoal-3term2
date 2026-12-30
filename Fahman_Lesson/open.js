// The Fahman icon in a grammar lesson: opens him over the lesson, so the student stays where they were. Without this script the icon is a plain link.
(() => {
  let box = null, from = null, pushed = false;
  const lock = on => { document.documentElement.style.overflow = document.body.style.overflow = on ? 'hidden' : ''; };
  function shut() {
    if (!box) return;
    box.remove(); box = null; lock(false); if (from) from.focus({ preventScroll: true });
  }
  function close() { if (pushed) { pushed = false; history.back(); } else shut(); }
  function open(a) {
    if (box) return;
    from = a; document.querySelectorAll('video,audio').forEach(v => v.pause()); try { speechSynthesis.cancel(); } catch (e) {}
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;height:100dvh;z-index:2147483000;background:' + (a.dataset.bg || '#FFCF3F');
    const f = document.createElement('iframe'); f.title = 'فهمان'; f.allow = 'autoplay'; f.src = a.getAttribute('href');
    f.style.cssText = 'display:block;width:100%;height:100%;border:0;background:' + (a.dataset.bg || '#FFCF3F'); f.onload = () => { try { f.contentWindow.focus(); } catch (e) {} };
    box.append(f); document.body.append(box); lock(true);
    if (window.top === window) try { history.pushState({ fahman: 1 }, ''); pushed = true; } catch (e) {} // the phone's back button closes him, not the lesson
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.fahman-go');
    if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); open(a);
  });
  // the icon at the top follows the tabs
  const up = document.querySelector('.fahman-go[data-tabs]'), pages = [...document.querySelectorAll('.page')];
  if (up) {
    const L = JSON.parse(up.dataset.tabs), base = up.getAttribute('href').split('#')[0];
    const set = () => { const i = pages.findIndex(p => p.classList.contains('active')), x = L.filter(r => r[0] <= i).pop() || L[0]; up.setAttribute('href', base + '#' + x[1]); up.querySelector('.fahman-name').innerHTML = x[2]; };
    const eye = new MutationObserver(set); pages.forEach(p => eye.observe(p, { attributes: true, attributeFilter: ['class'] })); set();
  }
  addEventListener('popstate', () => { pushed = false; shut(); });
  addEventListener('message', e => { if (box && e.source === box.firstChild.contentWindow && e.data === 'fahman:close') close(); });
})();
