"""
helper.py

Generic helper utilities for working with users and caching.
You can extend this file as your project grows.
"""

from typing import Any, Dict, List, Optional
import time

# In-memory "cache" just for demo purposes.
# In real life, this would be Redis or similar.
_CACHE: Dict[str, Dict[str, Any]] = {}


def get_user_permissions(user_id: int) -> List[str]:
    """
    Fake function that returns permissions for a given user.

    In a real system, this would query a database or an external service.
    """
    # Demo logic: just pretend we have two types of users
    if user_id % 2 == 0:
        return ["read_reports", "manage_team", "view_billing"]
    return ["read_reports"]


def cache_result(key: str, value: Any, ttl_seconds: int = 300) -> None:
    """
    Store a value in the in-memory cache with a TTL.

    :param key: cache key
    :param value: any serializable value
    :param ttl_seconds: time-to-live in seconds
    """
    expires_at = time.time() + ttl_seconds
    _CACHE[key] = {"value": value, "expires_at": expires_at}


def get_cached_result(key: str) -> Optional[Any]:
    """
    Retrieve a value from the in-memory cache if it hasn't expired.

    :param key: cache key
    :return: cached value or None if missing/expired
    """
    entry = _CACHE.get(key)
    if not entry:
        return None

    if entry["expires_at"] < time.time():
        # expired – delete and return None
        del _CACHE[key]
        return None

    return entry["value"]


def format_user_display_name(first_name: str, last_name: str) -> str:
    """
    Utility to build a display name consistently.

    :return: e.g. 'Harsh Gupta'
    """
    return f"{first_name.strip().title()} {last_name.strip().title()}"
