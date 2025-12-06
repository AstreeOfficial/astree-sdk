#!/usr/bin/env bash
echo "Cleaning workspace..."
pnpm -w -r run clean || true
