const fs = require('fs');
const content = fs.readFileSync('src/components/ui/spinning-text.tsx', 'utf8');
const updated = content.replace(
  'interface SpinningTextProps extends ComponentPropsWithoutRef<"div"> {',
  'interface SpinningTextProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {\n  className?: string;\n  style?: React.CSSProperties;'
);
fs.writeFileSync('src/components/ui/spinning-text.tsx', updated);
console.log("Updated SpinningTextProps");
