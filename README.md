# District court starter site
## Connect the filing form
1. Go to script.google.com, create a project, paste extras/filing-backend.gs.
2. Project Settings > Script Properties: add WEBHOOK with your Discord webhook URL.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Authorise.
4. Put the /exec address in filing_endpoint in _config.yml.
## Edit
- Names and links: _config.yml
- Docket: _data/parties.yml
- Opinions and orders: _data
