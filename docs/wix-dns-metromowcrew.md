# metromowcrew.com DNS before leaving Wix

Captured 2026-12-08 from Wix → Settings → Domains → metromowcrew.com → Manage DNS records.

Use this to point the site back at Wix. Leave the MX and TXT records in place when moving only the website. Nameservers stay on Wix unless they were changed.

## Nameservers

- ns13.wixdns.net
- ns12.wixdns.net

## A records

| Host | Value | TTL |
| --- | --- | --- |
| metromowcrew.com | 185.230.63.107 | 1 Hour |
| metromowcrew.com | 185.230.63.186 | 1 Hour |
| metromowcrew.com | 185.230.63.171 | 1 Hour |

## CNAME

| Host | Value | TTL |
| --- | --- | --- |
| www.metromowcrew.com | cdn3.wixdns.net | 1 Hour |

## MX

Google Workspace mailbox. The Wix row was truncated in the capture; priority and host were visible.

| Host | Points to | Priority | TTL |
| --- | --- | --- | --- |
| metromowcrew.com | aspmx.l.google… | 1 | 1 Hour |

No other MX records were listed.

## TXT

| Host | Value | TTL |
| --- | --- | --- |
| metromowcrew.com | v=spf1 include:_spf.google… | 1 Hour |

The remainder of the SPF value was cut off in the capture. Copy it from Wix before editing that record.

## SRV

None.
