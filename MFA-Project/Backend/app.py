# app.py
from flask import Flask
from flask_cors import CORS
from auth_routes import auth_bp
from duo_routes import duo_bp
from dotenv import load_dotenv
import os

load_dotenv()
app = Flask(__name__)
secret_key = os.getenv("SECRET_KEY")
if not secret_key:
    raise RuntimeError("SECRET_KEY must be set before starting the backend")

app.secret_key = secret_key
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.getenv("SESSION_COOKIE_SECURE", "false").lower() == "true",
)

allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:8081").split(",")
CORS(
    app,
    origins=[origin.strip() for origin in allowed_origins if origin.strip()],
    supports_credentials=True,
)

app.register_blueprint(auth_bp)
app.register_blueprint(duo_bp)

@app.route('/')
def index():
    return '<span style="color:green;">✅ MFA Backend is running!</span>'

if __name__ == '__main__':
    app.run(
        host=os.getenv("FLASK_HOST", "0.0.0.0"),
        port=int(os.getenv("FLASK_PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "false").lower() == "true",
    )
