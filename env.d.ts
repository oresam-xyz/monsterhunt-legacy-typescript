declare namespace NodeJS {
  interface ProcessEnv {
    SERVER_PORT: string;
    SERVER_URI: string;
    WEBSOCKET_PORT: string;
    USER_REQUESTS_LIMIT_PER_HOUR: string;
    USER_POINTS_PER_REQUEST: string;
    TOKEN_EXPIRE_TIME: string;
    AUTH_SIGN_SECRET: string;
    TEST_SUITE_SIGN_SECRET: string;
    TEST_SUITE_SERVICE_NAME: string;
    DISCORD_SIGN_SECRET: string;
    DISCORD_SERVICE_NAME: string;
    DISCORD_CLIENT_ID: string;
    DISCORD_CLIENT_SECRET: string;
    DISCORD_OAUTH_SCOPES: string;
    DATABASE_URI: string;
    DATABASE_NAME: string;
    LOG_COLLECTION_NAME: string;
    REDIS_URI: string;
    REDIS_PREFIX: string;
    NODE_ENV: string;
    LOGGING_LEVEL: string;
    SERVICE_NAME: string;
    REQUEST_TRACE_HEADER: string;
    DATETIME_FORMAT: string;
    LOGGING_DATETIME_FORMAT: string;
    DATE_FORMAT: string;
    SUPPORTED_LANGUAGES: string;
    SUPPORTED_PLATFORMS: string;
    AVAILABLE_MODES: string;
    PRIMARY_URI: string;
    WIKI_URI: string;

    ACCOUNT_CLOSURE_NOTICE_PERIOD_DAYS: string;
    MAX_SKILL_QUEUE_TIME_DAYS: string;
    MAX_SKILL_LEVEL: string;
    ACTIVE_REMINDER_LIMIT: string;
    MESSAGE_ACTIVITY_SCORE: string;
    MUTATED_SPAWN_CYCLE: string;
    MAX_MONSTER_LEVEL: string;
    MAX_HUNTING_GROUNDS: string;
    DEFAULT_GUILD_PREFIX: string;
    DEFAULT_GUILD_LANGUAGE: string;
  }
}
