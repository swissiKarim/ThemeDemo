# scenario-id: US-02/SC-4
from asb_ui import page_session, screenshot
import json

with page_session() as (page, base_url):
    page.goto(base_url + "/dashboard")
    page.wait_for_load_state("networkidle")
    page.click('[data-testid="theme-dark"]')
    page.wait_for_selector('[data-testid="theme-status"]')
    page.click('[data-testid="theme-light"]')
    page.wait_for_selector('[data-testid="theme-status"]')
    screenshot(page, "US-02/SC-4")
    print(json.dumps({
        "title": page.title(),
        "url": page.url,
        "text": page.inner_text("body"),
        "visible": {
            "theme-status": page.is_visible('[data-testid="theme-status"]'),
        },
    }))
