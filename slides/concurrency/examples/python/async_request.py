import aiohttp
import asyncio


async def request(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.text()


async def main():
    [resA, resB] = await asyncio.gather(
        request("https://example.com"), request("https://new.cs.unca.edu")
    )

    print(resA)
    print(resB)


if __name__ == "__main__":
    asyncio.run(main())
