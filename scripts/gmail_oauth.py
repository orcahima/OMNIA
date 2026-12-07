#!/usr/bin/env python3
"""One-time Gmail OAuth setup. Run locally: pip install google-auth-oauthlib"""
from google_auth_oauthlib.flow import InstalledAppFlow
SCOPES = ["https://www.googleapis.com/auth/gmail.send"]
flow = InstalledAppFlow.from_client_secrets_file("credentials.json", SCOPES)
creds = flow.run_local_server(port=0)
print("Refresh token:", creds.refresh_token)
print("Add to Supabase secrets: GMAIL_REFRESH_TOKEN")
