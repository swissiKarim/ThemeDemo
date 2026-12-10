# scenario-id: US-02/SC-2
from asb_ui import page_session, screenshot
import json

with page_session() as (page, base_url):
    page.goto(base_url + "/dashboard")
    page.wait_for_load_state("networkidle")
    visible = {
        "theme-status": page.is_visible('[data-testid="theme-status"]'),
    }
    screenshot(page, "US-02/SC-2")
    print(json.dumps({
        "title": page.title(),
        "url": page.url,
        "text": page.inner_text("body"),
        "visible": visible,
    }))
