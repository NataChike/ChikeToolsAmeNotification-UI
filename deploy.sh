#!/bin/bash

set -e

echo "Building React app..."
npm run build

echo "Deploying files..."
sudo rsync -av --delete dist/ /var/www/chiketools-ame-notification-ui/dist/

echo "Deployment completed."
