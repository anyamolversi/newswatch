import datetime as dt
import json
import unittest
from editorial_agent import canonical, deduplicate, parse_feed
from editor_audit import extract


class EditorialTests(unittest.TestCase):
    def test_links_restricted_and_tracking_removed(self):
        self.assertEqual(canonical("https://www.theverge.com/a?utm_source=x#part"), "https://www.theverge.com/a")
        self.assertEqual(canonical("https://theverge.com.evil.example/a"), "")

    def test_feed_filters_and_deduplicates(self):
        now = dt.datetime(2026, 12, 30, tzinfo=dt.timezone.utc)
        feed = b"""<rss><channel><item><title>AI and journalism</title>
        <link>https://www.poynter.org/story</link><pubDate>Tue, 29 Dec 2026 10:00:00 GMT</pubDate>
        <description>Newsroom policy</description></item></channel></rss>"""
        items = parse_feed(feed, "Poynter", now)
        self.assertEqual(len(items), 1)
        self.assertEqual(len(deduplicate(items + items)), 1)
        self.assertEqual(parse_feed(feed, "Poynter", now + dt.timedelta(days=10)), [])

    def test_audit_covers_every_story_without_claiming_verification(self):
        claims = extract()
        self.assertEqual(len({c["story"] for c in claims}), 5)
        self.assertTrue(all(c["status"] == "needs-review" for c in claims))


if __name__ == "__main__":
    unittest.main()
