import json
import os
import redis


def _get_redis_client():
    redis_url = os.getenv("REDIS_URL", "redis://127.0.0.1:6379/0")
    return redis.Redis.from_url(redis_url, decode_responses=True)


redis_client = _get_redis_client()


class ParticipantRedisService:
    @staticmethod
    def update_status(participant_id, data):
        key = f"participant:{participant_id}"
        redis_client.set(key, json.dumps(data), ex=86400)

    @staticmethod
    def get_status(participant_id):
        key = f"participant:{participant_id}"
        data = redis_client.get(key)
        if data:
            return json.loads(data)
        return None
