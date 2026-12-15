#!/bin/bash
# Replace ICE-FLOWERS with ICE-FLOWERS
grep -rIl "ICE-FLOWERS" . | xargs sed -i 's/ICE-FLOWERS/ICE-FLOWERS/g'
grep -rIl "ice-flowers" . | xargs sed -i 's/ice-flowers/ice-flowers/g'
