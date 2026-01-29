from aiohttp import ClientSession
from async_lru import alru_cache

class HttpClient:
    def __init__(self,base_url: str, headers: dict):
        self._session = ClientSession(
            base_url = base_url,
            headers = headers
        )

class CMCHTTPClient(HttpClient):
    @alru_cache
    async def get_listings(self):
        async with self._session.get('/v1/cryptocurrency/listings/latest') as response:
            result = await response.json()
            return result['data']

    @alru_cache
    async def get_currency(self, currency_id: int):
        async with self._session.get(
            url='/v2/cryptocurrency/quotes/latest',
            params={'id': currency_id}
        ) as response:
            result = await response.json()
            return result['data'][str(currency_id)]