"""
service.py

Example service layer that imports helpers from helper.py
and defines its own higher-level functions.
"""

from typing import Dict, Any, List

from helper import (
    get_user_permissions,
    cache_result,
    get_cached_result,
    format_user_display_name,
)


def get_user_profile(user_id: int, first_name: str, last_name: str) -> Dict[str, Any]:
    """
    Build a simple user profile object.

    This function uses helper.format_user_display_name and
    helper.get_user_permissions.
    """
    display_name = format_user_display_name(first_name, last_name)
    permissions = get_user_permissions(user_id)

    profile = {
        "user_id": user_id,
        "display_name": display_name,
        "permissions": permissions,
    }

    # Cache the profile for quick reuse
    cache_key = f"user_profile:{user_id}"
    cache_result(cache_key, profile, ttl_seconds=600)

    return profile


def get_user_profile_from_cache(user_id: int) -> Dict[str, Any]:
    """
    Try to load the user profile from cache; if missing, return an empty stub.
    """
    cache_key = f"user_profile:{user_id}"
    cached = get_cached_result(cache_key)
    if cached is not None:
        return cached

    # Cache miss: return a minimal stub (in real life you might fetch from DB)
    return {
        "user_id": user_id,
        "display_name": "Unknown User",
        "permissions": [],
        "note": "Cache miss - real implementation should fetch from DB.",
    }


def list_team_members_with_permissions(team_id: int, user_ids: List[int]) -> Dict[str, Any]:
    """
    Example higher-level function that could be turned into a user story.

    Given a list of user_ids in a team, return a structure containing
    each member and their permissions. This function uses helper utilities
    but implements its own logic as well.
    """
    members = []
    for uid in user_ids:
        profile = get_user_profile_from_cache(uid)
        # If the profile is a stub, you could enrich it here.
        if not profile["permissions"]:
            # fallback to direct permission lookup
            profile["permissions"] = get_user_permissions(uid)
        members.append(profile)

    return {
        "team_id": team_id,
        "members": members,
        "member_count": len(members),
    }


if __name__ == "__main__":
    # Simple manual test / demo
    profile = get_user_profile(42, "harsh", "gupta")
    print("Created profile:", profile)

    cached_profile = get_user_profile_from_cache(42)
    print("Cached profile:", cached_profile)

    team_summary = list_team_members_with_permissions(team_id=7, user_ids=[1, 2, 3, 4])
    print("Team summary:", team_summary)
