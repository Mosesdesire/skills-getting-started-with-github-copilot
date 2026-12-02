# Clearpath — confidential case review prototype

A responsive frontend concept for a confidential complaint and concern intake service, built with the repository's existing FastAPI static-file app.

## Run locally

From the repository root:

```bash
pip install -r requirements.txt
python src/app.py
```

Open <http://localhost:8000>.

## Important: prototype only

The report form is a UI prototype. It validates required fields and displays a preview confirmation, but deliberately does **not** transmit or save any report data. Do not collect real complaints with this version. The current FastAPI application is not a secure case-management backend.

Before accepting real reports, connect an appropriately secured backend and review the threat model, authorization, encryption, data retention and deletion, audit logging, access controls, abuse prevention, emergency guidance, and applicable privacy/legal requirements. Do not promise anonymity or confidentiality beyond what the implemented service can guarantee.
