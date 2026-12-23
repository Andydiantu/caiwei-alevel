// index.html holds both the home page and the question banks. The address decides which one is shown:
// "?bank=9702-as" opens a bank, and an address without a bank opens the home page.
// The question catalogue is large, so its scripts are only fetched for a bank.
(() => {
  const banks = {
    '0625': '0625 IGCSE 物理', '9702-as': '9702 AS 物理', '0620': '0620 IGCSE 化学', '9701-as': '9701 AS 化学',
    '0455': '0455 IGCSE 经济', '9708-as': '9708 AS 经济', '9708-a2': '9708 A2 经济'
  };
  const lastBank = 'caiwei-last-bank';
  const address = new URLSearchParams(location.search);
  const bank = address.get('bank');

  if (bank !== null || address.has('question')) {
    document.documentElement.classList.add('practice');
    if (Object.hasOwn(banks, bank)) {
      try { localStorage.setItem(lastBank, bank); } catch {}
    }
    const sources = Array.from(document.getElementById('practice-scripts').content.querySelectorAll('script'),
      script => script.getAttribute('src'));
    for (const source of sources) {
      const preload = document.createElement('link');
      preload.rel = 'preload';
      preload.as = 'script';
      preload.href = source;
      document.head.append(preload);
    }
    document.addEventListener('DOMContentLoaded', () => {
      for (const source of sources) {
        const script = document.createElement('script');
        script.src = source;
        script.async = false;
        document.body.append(script);
      }
    });
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    let last = null;
    try { last = localStorage.getItem(lastBank); } catch {}
    if (!Object.hasOwn(banks, last)) return;
    const link = document.getElementById('home-continue');
    link.href = `./?bank=${last}`;
    link.textContent = `继续练习 ${banks[last]}`;
    link.hidden = false;
  });
})();
