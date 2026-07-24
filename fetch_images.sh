#!/bin/bash
urls=(
"https://ibb.co/hJLn2xLz"
"https://ibb.co/xRx98JC"
"https://ibb.co/Q3JD3G4Q"
"https://ibb.co/0y9Tj6f7"
"https://ibb.co/ynZJs6qv"
"https://ibb.co/prMhv4bx"
"https://ibb.co/cKRMCpSb"
"https://ibb.co/7tTrf2kb"
"https://ibb.co/VpQWTjNY"
"https://ibb.co/XxMV6jyN"
"https://ibb.co/rKXLB1JP"
)

for url in "${urls[@]}"; do
  # extract og:image which usually points to the direct image
  direct_url=$(curl -s "$url" | grep -o 'property="og:image" content="[^"]*"' | cut -d'"' -f4)
  echo "\"$direct_url\","
done
