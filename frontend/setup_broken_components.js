const fs = require('fs');
const path = require('path');

const components = [
  'calendar', 'carousel', 'command', 'dialog', 'input-otp', 'menubar', 
  'navigation-menu', 'number-field', 'pagination', 'pin-input', 
  'range-calendar', 'sidebar', 'sonner', 'tags-input'
];

async function run() {
  for (const comp of components) {
    console.log(`Fetching ${comp}...`);
    try {
      const res = await fetch(`https://shadcn-vue.com/r/styles/new-york-v4/${comp}.json`);
      if (!res.ok) {
        console.error(`Failed to fetch ${comp}: ${res.status}`);
        continue;
      }
      const data = await res.json();
      
      for (const file of data.files) {
        // file.path in older registry, or file.name in newer registry
        const filePath = path.join(__dirname, 'src/components/ui', comp, file.name);
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(filePath, file.content, 'utf8');
        console.log(`  Created ${filePath}`);
      }
    } catch (err) {
      console.error(`Error processing ${comp}:`, err);
    }
  }
}
run();
