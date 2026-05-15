import logging
from fastapi import Request
import time

# Configure logging
logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s",
)

logger = logging.getLogger(__name__)

async def log_requests_middleware(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    log_message = f"{request.method} {request.url.path} - Status: {response.status_code} - Duration: {process_time:.4f}s"
    logger.info(log_message)
    return response
