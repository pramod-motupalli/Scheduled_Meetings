import secrets
import uuid
from django.contrib.auth.hashers import make_password
from django.utils import timezone
from .models import MeetingSession, ParticipantSession, ParticipantState, ProductApiKey
from django.core.cache import cache


def create_sdk_key_pair(product, environment="live", rate_limit=0):
    """Generate and persist a paired pk_ (public) and sk_ (secret) ProductApiKey."""
    if environment not in ("live", "test"):
        raise ValueError("Environment must be 'live' or 'test'.")

    pair_id = uuid.uuid4()
    raw_pk = f"pk_{environment}_{secrets.token_urlsafe(24)}"
    raw_sk = f"sk_{environment}_{secrets.token_urlsafe(32)}"

    public_key = ProductApiKey.objects.create(
        product=product,
        key_type=ProductApiKey.KEY_TYPE_PUBLIC,
        pair_id=pair_id,
        key_prefix=raw_pk[:12],
        key_lookup_hash=ProductApiKey.compute_lookup_hash(raw_pk),
        api_key_hash=make_password(raw_pk),
        environment=environment,
        rate_limit=rate_limit,
        is_active=True,
    )
    secret_key = ProductApiKey.objects.create(
        product=product,
        key_type=ProductApiKey.KEY_TYPE_SECRET,
        pair_id=pair_id,
        key_prefix=raw_sk[:12],
        key_lookup_hash=ProductApiKey.compute_lookup_hash(raw_sk),
        api_key_hash=make_password(raw_sk),
        environment=environment,
        rate_limit=rate_limit,
        is_active=True,
    )
    return raw_pk, raw_sk, public_key, secret_key

def join_meeting_session(session_id, user):
    session = MeetingSession.objects.get(id=session_id)
    return ParticipantSession.objects.create(
        meeting_session=session,
        user=user,
        joined_at=timezone.now()
    )

def leave_meeting_session(participant_session_id):
    participant_session = ParticipantSession.objects.get(id=participant_session_id)
    participant_session.left_at = timezone.now()
    participant_session.save()



def update_audio_state(meeting_id, user_id, mic_on):
    state, created = ParticipantState.objects.get_or_create(
        meeting_id=meeting_id,
        user_id=user_id
    )
    state.mic_on = mic_on
    state.save()


# ... your other functions ...

def add_participant_to_cache(meeting_id, user_id):
    cache_key = f"meeting_{meeting_id}_participants"
    active_users = cache.get(cache_key, set())
    active_users.add(user_id)
    cache.set(cache_key, active_users, timeout=86400)
    return active_users

def remove_participant_from_cache(meeting_id, user_id):
    cache_key = f"meeting_{meeting_id}_participants"
    active_users = cache.get(cache_key, set())
    if user_id in active_users:
        active_users.remove(user_id)
        cache.set(cache_key, active_users, timeout=86400)
    return active_users

def get_active_participants(meeting_id):
    cache_key = f"meeting_{meeting_id}_participants"
    return cache.get(cache_key, set())