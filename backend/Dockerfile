FROM python:3.11-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

COPY backend/requirements.txt ./requirements.txt
RUN apt-get update && apt-get install -y build-essential libpq-dev && \
    pip install --no-cache-dir -r requirements.txt && \
    apt-get purge -y --auto-remove build-essential

COPY backend/ ./

EXPOSE 5000

# Run gunicorn with 4 workers; ensure SERVICE_ACCOUNT_JSON passed via env or mount the key file.
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
