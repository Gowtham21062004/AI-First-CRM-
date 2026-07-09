from dotenv import load_dotenv
import os

# Load .env file
load_dotenv()

# ============================
# Groq Configuration
# ============================
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError(
        "GROQ_API_KEY not found. Please check your .env file."
    )

# ============================
# PostgreSQL Configuration
# ============================
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError(
        "DATABASE_URL not found. Please check your .env file."
    )