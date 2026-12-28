"""Private companion release client: credentials travel only to the exact K endpoint.

Compatibility downloads are handled by the existing callers during migration.
This module never follows redirects, trusts caller-provided digests implicitly,
or falls back to an anonymous request on private-delivery failure.
"""
import hashlib
import re
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

ORIGIN = "https://kwbegsybeyyxfmavjswv.supabase.co"
PATH = "/functions/v1/companion-package"
MAX_BYTES = 4 * 1024 * 1024


class ReleaseError(Exception):
    """Non-secret, fixed error message suitable for a recovery receipt."""


def is_private_release(url):
    try:
        return "private" in parse_qs(urlsplit(url).query).get("access", [])
    except (ValueError, TypeError):
        return False


def private_release_url(url, expected_sha):
    if not isinstance(expected_sha, str) or not re.fullmatch(r"[0-9a-f]{64}", expected_sha):
        raise ReleaseError("private_release_expected_hash_required")
    try:
        parts = urlsplit(url)
        params = parse_qs(parts.query, keep_blank_values=True)
    except (TypeError, ValueError):
        raise ReleaseError("private_release_invalid_url") from None
    if (parts.scheme != "https" or parts.netloc != "kwbegsybeyyxfmavjswv.supabase.co"
            or parts.path != PATH or parts.fragment or parts.username or parts.password
            or params.get("access") != ["private"]
            or any(k not in {"access", "build", "sha"} or len(v) != 1 for k, v in params.items())):
        raise ReleaseError("private_release_invalid_url")
    if params.get("build", ["latest"])[0] not in ("latest", "sha256-" + expected_sha):
        raise ReleaseError("private_release_build_mismatch")
    if params.get("sha", [expected_sha])[0] != expected_sha:
        raise ReleaseError("private_release_hash_mismatch")
    return ORIGIN + PATH + "?" + urlencode({
        "access": "private", "build": "sha256-" + expected_sha, "sha": expected_sha
    })


class _NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ReleaseError("private_release_redirect_denied")


def fetch_private_release(url, expected_sha, credentials, *, opener=None):
    canonical = private_release_url(url, expected_sha)
    if not credentials or len(credentials) != 2:
        raise ReleaseError("private_release_device_credentials_missing")
    device_id, device_key = credentials
    if (not isinstance(device_id, str)
            or not re.fullmatch(r"[a-fA-F0-9-]{36}", device_id)
            or not isinstance(device_key, str) or not device_key
            or len(device_key) > 512 or any(c in device_key for c in "\r\n")):
        raise ReleaseError("private_release_device_credentials_invalid")
    request = Request(canonical, headers={
        "X-Device-Id": device_id, "X-Device-Key": device_key,
        "Cache-Control": "no-store",
    })
    try:
        with (opener or build_opener(_NoRedirect())).open(request, timeout=120) as response:
            if response.status != 200:
                raise ReleaseError("private_release_download_failed")
            raw = response.read(MAX_BYTES + 1)
    except ReleaseError:
        raise
    except Exception:
        raise ReleaseError("private_release_download_failed") from None
    if not raw or len(raw) > MAX_BYTES:
        raise ReleaseError("private_release_invalid_size")
    if hashlib.sha256(raw).hexdigest() != expected_sha:
        raise ReleaseError("private_release_hash_mismatch")
    return raw
