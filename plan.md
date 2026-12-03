# Platform engineering

## What is platform engineering
Creating a reusable, automated process for developing and deploying an application.

## Why?
- Reduce mistakes
- Less wasted time
- More consistent processes
- Lower stakes (isolated dev environment)

## Making a change
### Demonstrate typo in the header
### Create a branch named `fix/header-typo` and make code change
### Create a PR
### Demonstrate Actions run
### Merge to main
### Demonstrate Actions run
### Show that new image is pushed to ACR
### Show that typo has been fixed in dev environment
### Create matching branch in infrastructure repo `fix/header-typo`
### Change terraform config to use that new image in prod
### Create a PR
### Demonstrate actions run
### Merge to main
### Terraform apply locally
### Show typo fixed in prod

## Observability
### Dashboard
