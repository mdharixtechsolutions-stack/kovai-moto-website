#!/bin/bash
set -e

echo "==> Building KMB Motors Website..."
npm run build

echo "==> Deploying to 129.121.137.27 (/var/www/kovaimotorbikes.com)..."
rsync -avz --delete -e "ssh -i ~/.ssh/jcb360_deploy -o StrictHostKeyChecking=no" dist/ root@129.121.137.27:/var/www/kovaimotorbikes.com/

echo "==> Setting permissions and reloading Nginx..."
ssh -i ~/.ssh/jcb360_deploy -o StrictHostKeyChecking=no root@129.121.137.27 "chown -R www-data:www-data /var/www/kovaimotorbikes.com && chmod -R 755 /var/www/kovaimotorbikes.com && systemctl reload nginx"

echo "==> Deployment complete! Live at https://www.kovaimotorbikes.com"
