import asyncio


async def coroA():
    await asyncio.sleep(1)
    print("I'm coroutine a!")


async def coroB():
    print("I'm coroutine b!")


async def main():
    await asyncio.gather(coroA(), coroB())


if __name__ == "__main__":
    asyncio.run(main())
