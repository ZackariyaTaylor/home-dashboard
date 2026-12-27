FROM python:3.14

COPY --from=ghcr.io/astral-sh/uv:latest /uv /bin/uv

WORKDIR /code

COPY ./pyproject.toml ./uv.lock /code/
RUN UV_PYTHON_DOWNLOADS=0 uv sync --locked --no-dev --no-install-project --no-cache

COPY ./src /code/src

ENV PATH="/code/.venv/bin:$PATH"

CMD ["fastapi", "run", "src/main.py", "--port", "8000"]
