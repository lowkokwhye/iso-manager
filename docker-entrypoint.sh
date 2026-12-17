#!/bin/sh
set -e
mkdir -p /app/data/evidence
chown -R nextjs:nodejs /app/data/evidence
su-exec nextjs ./node_modules/.bin/prisma db push
exec su-exec nextjs node server.js
