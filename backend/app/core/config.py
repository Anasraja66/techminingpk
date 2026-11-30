from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    app_name: str = "TechMining Global API"
    app_version: str = "1.0.0"
    environment: str = "development"
    database_url: str = "sqlite:///./techmining.db"
    cors_origins: str = "http://localhost:8080,http://127.0.0.1:8080,http://localhost:3000"

    # Optional LLM provider keys for AI Site Advisor
    openai_api_key: str = ""
    openai_model: str = "gpt-4o-mini"
    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.0-flash"

    # Hostinger SMTP email notifications for lead & partner forms
    smtp_host: str = "smtp.hostinger.com"
    smtp_port: int = 465
    smtp_user: str = "info@techminingglobal.com"
    smtp_password: str = ""
    notify_email_info: str = "info@techminingglobal.com"
    notify_email_partner: str = "partner@techminingglobal.com"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
