export async function extractDOM(page) {
    const dom = await page.evaluate(() => {
      function getElementData(el) {
        return {
          tag: el.tagName,
          text: el.innerText?.slice(0, 100),
          id: el.id,
          class: el.className,
          name: el.name,
          type: el.type,
          placeholder: el.placeholder
        };
      }
  
      const elements = Array.from(document.querySelectorAll("input, button, a, select, textarea"));
  
      return elements.map(getElementData);
    });
  
    return dom;
  }
  