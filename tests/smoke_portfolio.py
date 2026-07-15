from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
SCRIPT = ROOT / "script.js"
STYLE = ROOT / "style.css"
CV = ROOT / "assets" / "NguyenHuuTan_ITDeveloper_CV.pdf"


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def assert_contains(text: str, needle: str) -> None:
    assert needle in text, f"Missing expected content: {needle!r}"


def test_portfolio_is_positioned_for_it_fullstack_developer():
    html = read(INDEX)
    assert_contains(html, "IT / Full-stack Developer")
    assert_contains(html, "internal systems")
    assert_contains(html, "Download CV")
    assert_contains(html, "Experience")
    assert_contains(html, "Featured Case Studies")


def test_company_case_studies_and_confidentiality_note_exist():
    html = read(INDEX)
    script = read(SCRIPT)
    combined = html + "\n" + script
    for title in [
        "LNG Fulfillment Platform v2",
        "LNG HR Management Portal",
        "LNG System",
        "LNG Internal Operations Portal",
    ]:
        assert_contains(combined, title)
    assert_contains(combined, "Company project source code and sensitive business data are private")


def test_case_study_modal_and_bilingual_controls_exist():
    html = read(INDEX)
    script = read(SCRIPT)
    assert_contains(html, "case-modal")
    assert_contains(html, "case-studies-grid")
    assert_contains(html, 'data-lang="en"')
    assert_contains(html, 'data-lang="vi"')
    assert_contains(script, "renderCaseStudies")
    assert_contains(script, "openCaseModal")


def test_cv_asset_is_available():
    assert CV.exists(), "CV PDF must exist at assets/NguyenHuuTan_ITDeveloper_CV.pdf"
    assert CV.stat().st_size > 10_000, "CV PDF should not be empty or a placeholder"


def main() -> int:
    tests = [
        test_portfolio_is_positioned_for_it_fullstack_developer,
        test_company_case_studies_and_confidentiality_note_exist,
        test_case_study_modal_and_bilingual_controls_exist,
        test_cv_asset_is_available,
    ]
    failures = 0
    for test in tests:
        try:
            test()
            print(f"PASS {test.__name__}")
        except AssertionError as exc:
            failures += 1
            print(f"FAIL {test.__name__}: {exc}")
    return failures


if __name__ == "__main__":
    raise SystemExit(main())
