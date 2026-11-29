"""Transient Gemini retries and optional fallback model (free-tier congestion)."""

from __future__ import annotations

import time
from collections.abc import Callable
from typing import TypeVar

from config import Config
from utils.logging import logger

T = TypeVar("T")


def is_transient_gemini_error(exc: BaseException) -> bool:
    msg = str(exc)
    low = msg.lower()
    return (
        "503" in msg
        or "UNAVAILABLE" in msg
        or "high demand" in low
        or "temporarily" in low and "overloaded" in low
    )


def call_with_model_fallback(
    fn: Callable[[str], T],
    *,
    primary: str | None = None,
    fallback: str | None = None,
    label: str = "Gemini",
) -> T:
    """
    Call fn(model_id). On transient 503/UNAVAILABLE: retry once on the same
    model, then try GEMINI_FALLBACK_MODEL once if set and different.
    """
    primary_model = (primary or Config.GEMINI_MODEL or "").strip()
    fallback_model = (fallback if fallback is not None else Config.GEMINI_FALLBACK_MODEL or "").strip()
    models: list[str] = [primary_model] if primary_model else []
    if fallback_model and fallback_model not in models:
        models.append(fallback_model)
    if not models:
        raise RuntimeError("No Gemini model configured.")

    last_exc: BaseException | None = None
    for index, model in enumerate(models):
        for attempt in (1, 2):
            try:
                return fn(model)
            except Exception as exc:
                last_exc = exc
                if not is_transient_gemini_error(exc):
                    raise
                if attempt == 1:
                    logger.warning(
                        "%s transient error on %s (attempt 1); retrying once",
                        label,
                        model,
                    )
                    time.sleep(0.4)
                    continue
                if index < len(models) - 1:
                    logger.warning(
                        "%s still failing on %s (%s); trying fallback %s",
                        label,
                        model,
                        type(exc).__name__,
                        models[index + 1],
                    )
                break
    assert last_exc is not None
    raise last_exc
