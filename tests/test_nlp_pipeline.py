from backend.nlp_pipeline import analyze_text

def test_sincere_delivery():
    result = analyze_text("She sincerely said bless your heart")

    assert result["recognized"] is True

    supported = [
        item["id"]
        for item in result["interpretation results"]
        if item["supported"]
    ]

    assert supported == ["sympathy"]

def test_sarcastic_delivery():
    result = analyze_text("She sarcastically said bless your heart")

    assert result["recognized"] is True

    supported = [
        item["id"]
        for item in result["interpretation results"]
        if item["supported"]
    ]

    assert supported == ["condescension"]

def test_insufficient_context():
    result = analyze_text("She said bless your heart")

    assert result["recognized"] is True
    assert len(result["interpretation results"]) == 2

    assert not any(
        item["supported"]
        for item in result["interpretation results"]
    )

def test_unrecognized_expression():
    result = analyze_text("When pigs fly")

    assert result["recognized"] is False