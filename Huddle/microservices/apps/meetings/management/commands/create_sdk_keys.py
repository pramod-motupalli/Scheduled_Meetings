import secrets
import uuid

from django.contrib.auth.hashers import make_password
from django.core.management.base import BaseCommand

from apps.meetings.models import Product, ProductApiKey


class Command(BaseCommand):
    help = "Create or update a Product and generate a paired Public (pk_) and Secret (sk_) API key."

    def add_arguments(self, parser):
        parser.add_argument("--product", required=True, help="Product slug (e.g. huddle-app1)")
        parser.add_argument("--name", default="", help="Product display name")
        parser.add_argument("--env", default="live", choices=["live", "test"], help="Key environment")
        parser.add_argument(
            "--origin",
            action="append",
            default=[],
            help="Allowed Origin for pk_ key (can be passed multiple times, e.g. http://localhost:3000)",
        )

    def handle(self, *args, **options):
        slug = options["product"].strip()
        name = options["name"].strip() or slug.replace("-", " ").title()
        env_name = options["env"]
        origins = options["origin"] or ["http://localhost:3000", "http://127.0.0.1:3000"]

        product, created = Product.objects.get_or_create(
            slug=slug,
            defaults={
                "name": name,
                "status": "active",
                "allowed_origins": origins,
            },
        )
        if not created and options["origin"]:
            existing = set(product.allowed_origins or [])
            existing.update(origins)
            product.allowed_origins = sorted(existing)
            product.save(update_fields=["allowed_origins"])

        pair_id = uuid.uuid4()
        raw_pk = f"pk_{env_name}_{secrets.token_urlsafe(24)}"
        raw_sk = f"sk_{env_name}_{secrets.token_urlsafe(32)}"

        ProductApiKey.objects.create(
            product=product,
            key_type=ProductApiKey.KEY_TYPE_PUBLIC,
            pair_id=pair_id,
            key_prefix=raw_pk[:12],
            key_lookup_hash=ProductApiKey.compute_lookup_hash(raw_pk),
            api_key_hash=make_password(raw_pk),
            environment=env_name,
            is_active=True,
        )
        ProductApiKey.objects.create(
            product=product,
            key_type=ProductApiKey.KEY_TYPE_SECRET,
            pair_id=pair_id,
            key_prefix=raw_sk[:12],
            key_lookup_hash=ProductApiKey.compute_lookup_hash(raw_sk),
            api_key_hash=make_password(raw_sk),
            environment=env_name,
            is_active=True,
        )

        self.stdout.write(self.style.SUCCESS(f"Product: {product.name} ({product.slug})"))
        self.stdout.write(f"Allowed Origins: {product.allowed_origins}")
        self.stdout.write(self.style.WARNING(f"PUBLIC KEY (frontend <script>): {raw_pk}"))
        self.stdout.write(self.style.WARNING(f"SECRET KEY (backend only):      {raw_sk}"))
