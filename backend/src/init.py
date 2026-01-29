from src.config import settings
from src.http_client import CMCHTTPClient

cmc_client = CMCHTTPClient(
    base_url='https://pro-api.coinmarketcap.com',
    headers={
            'Accepts': 'application/json',
            'X-CMC_PRO_API_KEY': settings.CMC_API_KEY,
            }
)