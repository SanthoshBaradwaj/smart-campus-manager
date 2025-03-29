import os
DATABASE_URL = os.getenv("DATABASE_URL", "postgres://postgres:postgres@localhost:5433/smart_campus")
