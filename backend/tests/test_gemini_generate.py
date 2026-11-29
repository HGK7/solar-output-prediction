"""Tests for transient Gemini retry + fallback helper."""

from __future__ import annotations

import pytest

from utils.gemini_generate import call_with_model_fallback, is_transient_gemini_error


class _ServerError(Exception):
    pass


def test_is_transient_gemini_error_detects_503():
    assert is_transient_gemini_error(
        _ServerError(
            "503 UNAVAILABLE. This model is currently experiencing high demand."
        )
    )
    assert not is_transient_gemini_error(ValueError("bad json"))


def test_call_with_model_fallback_retries_then_succeeds(monkeypatch):
    monkeypatch.setattr("utils.gemini_generate.time.sleep", lambda *_: None)
    calls: list[str] = []

    def fn(model: str) -> str:
        calls.append(model)
        if len(calls) == 1:
            raise _ServerError("503 UNAVAILABLE high demand")
        return f"ok:{model}"

    assert (
        call_with_model_fallback(
            fn, primary="gemini-3.5-flash-lite", fallback="gemini-3.6-flash"
        )
        == "ok:gemini-3.5-flash-lite"
    )
    assert calls == ["gemini-3.5-flash-lite", "gemini-3.5-flash-lite"]


def test_call_with_model_fallback_uses_fallback_model(monkeypatch):
    monkeypatch.setattr("utils.gemini_generate.time.sleep", lambda *_: None)
    calls: list[str] = []

    def fn(model: str) -> str:
        calls.append(model)
        if model == "gemini-3.5-flash-lite":
            raise _ServerError("503 UNAVAILABLE")
        return f"ok:{model}"

    assert (
        call_with_model_fallback(
            fn, primary="gemini-3.5-flash-lite", fallback="gemini-3.6-flash"
        )
        == "ok:gemini-3.6-flash"
    )
    assert calls == [
        "gemini-3.5-flash-lite",
        "gemini-3.5-flash-lite",
        "gemini-3.6-flash",
    ]


def test_call_with_model_fallback_raises_non_transient():
    def fn(_model: str) -> str:
        raise ValueError("invalid api key")

    with pytest.raises(ValueError, match="invalid api key"):
        call_with_model_fallback(
            fn, primary="gemini-3.5-flash-lite", fallback="gemini-3.6-flash"
        )
