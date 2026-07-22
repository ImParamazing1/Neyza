#!/bin/bash
find src -type f \( -name "*.tsx" -o -name "*.ts" \) -exec sed -i 's/bg-clip-text/bg-clip-text animate-aurora-text bg-[length:250%_250%]/g' {} +
