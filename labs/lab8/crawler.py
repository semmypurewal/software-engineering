import asyncio
import time
from collections import deque
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup


class UrlToCrawl:
    def __init__(self, url, depth):
        self._url = url
        self._depth = depth

    @property
    def url(self):
        return self._url

    @property
    def depth(self):
        return self._depth

    def __str__(self):
        return f"({self._url}, depth={self._depth})"


class Crawler:
    def __init__(self, url):
        self._url_to_crawl = UrlToCrawl(url, 0)
        self._queue = deque()
        self._visited = set()

    def visitSync(self, url_to_crawl):
        url = url_to_crawl.url
        if url not in self._visited:
            print(f"visiting {url}")
            self._visited.add(url)
            response = requests.get(url)
            return self._extractLinks(url_to_crawl, response.text)
        else:
            print(f"already visited {url}")
            return []

    def crawlSync(self, max_depth=2):
        next_links = self.visitSync(self._url_to_crawl)
        self._queue.extend(next_links)

        while len(self._queue) > 0 and self._queue[0].depth < max_depth:
            link_to_visit = self._queue.popleft()
            next_links = self.visitSync(link_to_visit)
            self._queue.extend(next_links)

            if len(self._queue) > 0:
                print(f"next: {str(self._queue[0])}")

    def _extractLinks(self, root_url_to_crawl, body):
        soup = BeautifulSoup(body, "html.parser")
        anchors = soup.find_all("a")
        links = []
        for anchor in anchors:
            href = anchor.get("href")
            if href and href.startswith("http:"):
                print(f"WARNING: found non-encrypted link {href}")
            if href and (href.startswith("https") or href.startswith("/")):
                absolute_url = urljoin(root_url_to_crawl.url, href)
                links.append(UrlToCrawl(absolute_url, root_url_to_crawl.depth + 1))

        return links


async def main():
    start_time = time.time()
    Crawler("https://new.cs.unca.edu").crawlSync(max_depth=2)
    elapsed_time = time.time() - start_time
    print(f"crawlSync took {elapsed_time:.3f} seconds to complete.")


if __name__ == "__main__":
    asyncio.run(main())
