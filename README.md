## Project name
SayWhat?

## Purpose
A comprehension barrier diagnostic tool that helps users understand confusing expressions by examining context and aiming to determine the source of confusion while providing a contextually-aware explanation of the phrase. 

## Name
Amanda Sotak

## Technologies used
- HTML
- CSS
- JavaScript
- Python
- Uvicorn
- SpaCy
- Sentence Transformers
- PyTorch
- Pytest
- Playwright

## Prerequisites
- Web browser
- Git (for cloning)
- Python 3.13 (for NLP dependency compatibility)
- Internet connection for dependency and model download

## Installation
- Clone the repository:
`git clone https://github.com/acsotak/SayWhat`
- If using terminal, navigate to the project directory
`cd SayWhat`
- Create a virtual environment:
`python -m venv .venv`
- Activate the virtual environment with PowerShell:
`.\.venv\Scripts\Activate.ps1
- Install required dependencies:
`python -m pip install -r requirements.txt`
- Install spaCy model:
`python -m spacy download en_core_web_sm`

## Configuration
No configuration is required. The pretrained NLI model (cross-encoder/nli-deberta-v3-small) is automatically downloaded.

## Running the Application
- Open terminal in `SayWhat` project folder
- Activate virtual environment
- Start server:
`python -m uvicorn backend.main:app --reload`

- Open `http://127.0.0.1:8000` in a web browser
-SayWhat? homepage will load

## Trying Sprint 1 Functionality
- Enter `bless your heart` into the text box
- Click submit arrow or press Enter
- Wait for Results page to load
- View the phrase explanation
- Press `X` in upper right corner to return to the homepage
- Enter any other phrase or word and press Enter/submit arrow
- Once Results page loads, verify a "no match found" style message appears

## Trying Sprint 2 Functionality
- Enter `she sincerely said bless your heart after I lost my job` into the text box and click submit or hit enter key
- Wait for Results page to load
- View the expression being isolated and expanding away from entered context
- Confirm sympathetic explanation is displayed
- Click `X` to return to homepage
- Enter `she sarcastically said bless your heart when I woke up late` into the text box and click submit or hit enter key
- Confirm the condescending explanation is displayed
- Return to homepage
- Enter `she said bless your heart` and submit
- Confirm both positive and negative explanations are displayed due to insufficient contextual evidence

## Saving Expressions
- submit a recognized expression like `bless your heart`
- Click `Save this phrase` button on Results page
- Hover lefthand navigation bar to direct to Saved Phrases page
- Confirm saved expression and explanation are displayed
- Refresh page to confirm saved entry persists

## Known Limitations
- Recognized expressions are limited to three stored in expressions.json
- Recognition logic is spelling-specific
- Contextual interpretation relies on evidence from speaker delivery
- Classifications may be incorrect
- Storage is local in the browser
- Suggested phrase is not functional

## Automated Testing
- Pytest is used for backend testing and Playwright is used for frontend testing

## Test Setup
- Install required dependencies:
`python -m pip install -r requirements.txt`

- Install Chromium browser for Playwright:
`python -m playwright install chromium`

## Running Tests
- Start server:
`python -m uvicorn backend.main:app --reload`

- While server is running, open a new terminal with virtual environment active and execute:
`python -m pytest tests/ -v`
