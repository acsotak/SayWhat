from playwright.sync_api import Page, expect

BASE_URL = "http://127.0.0.1:8000"

def submit_expression(page, text):
    page.set_viewport_size({
        "width": 1920,
        "height": 1080
    })

    page.goto(BASE_URL)
    page.locator("#promptStart").fill(text)
    page.locator(".submitButton").click()

    expect(page.locator("#resultsHeader")).to_be_visible(
        timeout=60000
    )

def test_contextual_explanation(page: Page):
    submit_expression(
        page, "She sincerely said bless your heart"
    )

    expect(page.locator("#resultDefinition")).to_have_text(
        "An expression of sympathy or affection."
    )

def test_insufficient_context(page: Page):
    submit_expression(
        page, "She said bless your heart"
    )

    definition = page.locator("#resultDefinition")

    expect(definition).to_contain_text("sympathy")
    expect(definition).to_contain_text("condescension")

def test_save_and_retrieve_phrase(page: Page):
    submit_expression(
        page, "She sincerely said bless your heart"
    )

    page.locator("#saveButton").click()

    page.goto(BASE_URL + "/saved")

    expect(page.locator(".savedPhraseCard")).to_have_count(1)

    expect(page.locator(".savedPhraseCard")).to_contain_text(
        "bless your heart"
    )

    expect(page.locator(".savedPhraseCard")).to_contain_text(
        "An expression of sympathy or affection."
    )

    page.reload()

    expect(page.locator(".savedPhraseCard")).to_have_count(1)

def test_duplicate_prevention(page: Page):
    submit_expression(
        page, "She sincerely said bless your heart"
    )

    page.locator("#saveButton").click()
    page.locator("#saveButton").click()

    page.goto(BASE_URL + "/saved")

    expect(page.locator(".savedPhraseCard")).to_have_count(1)

def test_empty_storage(page: Page):
    page.goto(BASE_URL + "/saved")

    expect(page.locator("#savedPhrasesList")).to_have_text(
        "Nothing saved yet"
    )