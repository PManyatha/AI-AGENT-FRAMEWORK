export async function analyzeFullSite(page) {

    // Extract navigation + UI + forms
    const siteData = await page.evaluate(() => {
  
      const navLinks = Array.from(document.querySelectorAll("nav a")).map(a => ({
        text: a.innerText.trim(),
        href: a.href
      }));
  
      const buttons = Array.from(document.querySelectorAll("button")).map(btn => ({
        text: btn.innerText.trim()
      }));
  
      const inputs = Array.from(document.querySelectorAll("input")).map(input => ({
        type: input.type,
        placeholder: input.placeholder,
        name: input.name
      }));
  
      const forms = Array.from(document.querySelectorAll("form")).map(() => ({
        type: "form"
      }));
  
      return {
        navLinks,
        buttons,
        inputs,
        forms
      };
    });
  
    return siteData;
  }
  