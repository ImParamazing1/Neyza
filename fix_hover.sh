#!/bin/bash
find src -type f \( -name "*.tsx" -o -name "*.ts" \) -exec sed -i 's/group-hover:bg-clip-text animate-aurora-text bg-\[length:250%_250%\]/group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-\[length:250%_250%\]/g' {} +
find src -type f \( -name "*.tsx" -o -name "*.ts" \) -exec sed -i 's/group-data-\[active=true\]:bg-clip-text animate-aurora-text bg-\[length:250%_250%\]/group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%]/g' {} +
