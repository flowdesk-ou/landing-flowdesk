# Deployment

## Server

- **Host:** `virt141231@flowdesk.ee`
- **Web root:** `~/domeenid/www.flowdesk.ee/htdocs`
- **SSH key:** configured in `.env.local`

## Deploy

After pushing to `main`, SSH into the server and run:

```bash
ssh virt141231@flowdesk.ee "bash deploy_flowdesk.sh"
```

This fetches the latest `main` branch and resets the web root to match.

## What the script does

1. `git fetch origin main`
2. `git checkout -B main`
3. `git reset --hard origin/main`
4. `git clean -fdx`

Logs are written to `~/domeenid/www.flowdesk.ee/deploy.log`.
