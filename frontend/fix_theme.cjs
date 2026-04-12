const fs = require('fs');

const transformClass = (cls) => {
  const parts = cls.split(':');
  const baseClass = parts.pop();
  const prefix = parts.length > 0 ? parts.join(':') + ':' : '';
  
  let newPairs = [];
  switch (baseClass) {
    case 'bg-zinc-950': newPairs = ['bg-zinc-50', 'dark:bg-zinc-950']; break;
    case 'bg-zinc-900': newPairs = ['bg-white', 'dark:bg-zinc-900']; break;
    case 'bg-zinc-800': newPairs = ['bg-zinc-100', 'dark:bg-zinc-800']; break;
    case 'bg-zinc-800/30': newPairs = ['bg-zinc-100/50', 'dark:bg-zinc-800/30']; break;
    case 'bg-zinc-800/50': newPairs = ['bg-zinc-100/50', 'dark:bg-zinc-800/50']; break;
    case 'bg-zinc-800/60': newPairs = ['bg-zinc-100/60', 'dark:bg-zinc-800/60']; break;
    case 'bg-zinc-950/30': newPairs = ['bg-zinc-50/50', 'dark:bg-zinc-950/30']; break;
    case 'bg-zinc-950/50': newPairs = ['bg-zinc-50/50', 'dark:bg-zinc-950/50']; break;
    case 'border-zinc-800': newPairs = ['border-zinc-200', 'dark:border-zinc-800']; break;
    case 'border-zinc-800/50': newPairs = ['border-zinc-200/50', 'dark:border-zinc-800/50']; break;
    case 'border-zinc-800/60': newPairs = ['border-zinc-200/60', 'dark:border-zinc-800/60']; break;
    case 'border-zinc-700': newPairs = ['border-zinc-300', 'dark:border-zinc-700']; break;
    case 'text-zinc-600': newPairs = ['text-zinc-500', 'dark:text-zinc-600']; break;
    case 'text-zinc-500': newPairs = ['text-zinc-500', 'dark:text-zinc-500']; break;
    case 'text-zinc-400': newPairs = ['text-zinc-500', 'dark:text-zinc-400']; break;
    case 'text-zinc-300': newPairs = ['text-zinc-600', 'dark:text-zinc-300']; break;
    case 'text-zinc-200': newPairs = ['text-zinc-700', 'dark:text-zinc-200']; break;
    case 'text-zinc-100': newPairs = ['text-zinc-900', 'dark:text-zinc-100']; break;
    case 'text-zinc-50': newPairs = ['text-black', 'dark:text-zinc-50']; break;
  }
  
  if (newPairs.length) {
    return prefix + newPairs[0] + ' ' + prefix + newPairs[1];
  }
  return cls;
}

const files = [
  'src/layouts/DashboardLayout.vue',
  'src/features/dashboard/components/DashboardOverview.vue'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  content = content.replace(/class="([^"]+)"/g, (match, classString) => {
     const classes = classString.split(/\s+/);
     const newClasses = classes.map(c => {
         if (c.includes('dark:') || c === 'dark') return c; // keep existing dark markers
         return transformClass(c);
     });
     return `class="${newClasses.join(' ')}"`;
  });
  
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Fixed backgrounds/colors!');
