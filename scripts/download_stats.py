"""Write the cumulative PyPI downloads of icpp-pro as JSON, for the chart on
the home page (docs/javascript/download_stats.js).

The numbers come from ClickHouse's public copy of the PyPI download logs
(https://clickpy.clickhouse.com), which needs no account. The count includes
the downloads of the package under its earlier names.

Usage: python scripts/download_stats.py site/download-stats.json

When the numbers can't be fetched, it warns and writes nothing, so a deploy
still goes through; the page then says the statistics are not available.
"""

from __future__ import annotations

import datetime
import json
import sys
import urllib.request

URL = "https://sql-clickhouse.clickhouse.com/?user=demo"
QUERY = """
SELECT date, sum(count)
FROM pypi.pypi_downloads_per_day
WHERE project IN ('icpp', 'icpp-free', 'icpp-pro')
GROUP BY date
ORDER BY date
FORMAT TSV
"""


def fetch_daily() -> dict[datetime.date, int]:
    """Return the downloads per day."""
    request = urllib.request.Request(URL, data=QUERY.encode("utf-8"), method="POST")
    with urllib.request.urlopen(request, timeout=15) as response:
        text = response.read().decode("utf-8")
    daily = {}
    for line in text.splitlines():
        day, count = line.split("\t")
        daily[datetime.date.fromisoformat(day)] = int(count)
    return daily


def cumulative(daily: dict[datetime.date, int]) -> list[list[str | int]]:
    """Return [[date, total so far], ...] for every day from the first to the
    last, so a day without downloads keeps the total of the day before."""
    day, last = min(daily), max(daily)
    total = 0
    series: list[list[str | int]] = []
    while day <= last:
        total += daily.get(day, 0)
        series.append([day.isoformat(), total])
        day += datetime.timedelta(days=1)
    return series


def main() -> None:
    """Fetch the downloads and write the JSON file."""
    if len(sys.argv) != 2:
        sys.exit(f"Usage: python {sys.argv[0]} <output.json>")
    try:
        daily = fetch_daily()
    except (OSError, ValueError) as e:
        print(f"WARNING: could not fetch the download statistics: {e}")
        return
    if not daily:
        print("WARNING: the download statistics came back empty")
        return
    series = cumulative(daily)
    with open(sys.argv[1], "w", encoding="utf-8") as file:
        json.dump({"series": series}, file, separators=(",", ":"))
    print(f"Wrote {sys.argv[1]}: {series[-1][1]:,} downloads up to {series[-1][0]}")


if __name__ == "__main__":
    main()
