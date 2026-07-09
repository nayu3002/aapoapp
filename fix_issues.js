const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('f:/AapoApp Website/aapoapp-site/src');
let changedFiles = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // 1. PADDING FIXES
  content = content.replace(/padding:\s*(['"])([0-9]+px)\s+24px(\s+[0-9]+px)?\1/g, 'padding: $1$2 5%$3$1');
  content = content.replace(/padding:\s*([0-9]+px)\s+24px(\s+[0-9]+px)?([^;]*);/g, 'padding: $1 5%$2$3;');
  content = content.replace(/padding:\s*['"]20px\s+22px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*['"]20px\s+20px\s+18px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*28([,}])/g, 'padding: 36$1');
  content = content.replace(/padding:\s*['"]24px\s+24px\s+20px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*['"]24px\s+22px\s+20px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*['"]28px\s+24px['"]/g, 'padding: \'36px 5%\'');
  content = content.replace(/padding:\s*['"]20px\s+18px\s+18px['"]/g, 'padding: 28');
  content = content.replace(/padding:\s*['"]14px\s+16px['"]/g, 'padding: \'20px 24px\'');
  content = content.replace(/padding:\s*['"]20px\s+20px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*['"]24px\s+24px['"]/g, 'padding: 32');
  content = content.replace(/padding:\s*['"]32px\s+24px['"]/g, 'padding: \'40px 5%\'');

  // 2. HEADER/FOOTER FIXES (only for pages in src/app/...)
  // If it's a page.tsx that exports a component and returns <main>
  if (file.replace(/\\/g, '/').includes('/app/') && file.endsWith('page.tsx')) {
    if (!content.includes('<Navigation />') && content.includes('<main>')) {
      // add imports if missing
      let newImports = '';
      if (!content.includes('import Navigation')) {
        newImports += "import Navigation from '@/components/sections/Navigation'\n";
      }
      if (!content.includes('import Footer')) {
        newImports += "import Footer from '@/components/sections/Footer'\n";
      }
      
      // place imports after the last import statement
      const importMatches = [...content.matchAll(/^import .* from .*$/gm)];
      if (importMatches.length > 0) {
        const lastImport = importMatches[importMatches.length - 1];
        const index = lastImport.index + lastImport[0].length;
        content = content.substring(0, index) + '\n' + newImports + content.substring(index);
      } else {
        content = newImports + content;
      }
      
      // insert Navigation after <main> and Footer before </main>
      content = content.replace(/<main[^>]*>/, '$&\n      <Navigation />');
      content = content.replace(/<\/main>/, '      <Footer />\n    </main>');
    }
  }

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    changedFiles++;
    console.log('Updated', file);
  }
});

console.log('Total files updated:', changedFiles);
