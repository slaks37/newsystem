"""Run with openpyxl and a folder of O*NET® 31.1 Database Excel downloads.
https://www.onetcenter.org/database.html by U.S. Department of Labor,
Employment and Training Administration (USDOL/ETA), CC BY 4.0
https://creativecommons.org/licenses/by/4.0/ . O*NET® is a trademark of USDOL/ETA.
NewSystem selects skill and activity ratings, indexes alternative titles and adds local terms.
USDOL/ETA has not endorsed, tested, or approved these modifications.
"""
import json, sys, statistics
from collections import defaultdict
from pathlib import Path
from openpyxl import load_workbook


def rows(name):
    file = Path(sys.argv[1]) / (name + ".xlsx")
    if not file.exists():
        file = file.with_name(file.name.replace(" ", "%20"))
    book = load_workbook(file, read_only=True, data_only=True)
    yield from book.active.iter_rows(min_row=2, values_only=True)
    book.close()


def highlights(name, limit):
    ratings, baseline = defaultdict(dict), defaultdict(list)
    for row in rows(name):
        code, _, _, item, scale, _, score = row[:7]
        if scale == "IM" and row[11] != "Y" and score is not None:
            ratings[code][item] = score
            baseline[item].append(score)
    # Balance importance with how distinctive an activity is across roles.
    means = {key: statistics.mean(values) for key, values in baseline.items()}
    return {code: sorted(items, key=lambda k: means[k] * .45 - items[k])[:limit]
            for code, items in ratings.items()}


skills = highlights("Transferable Skills", 3)
activities = highlights("Work Activities", 2)
aliases = defaultdict(set)
for code, title, other, short, source in rows("Job Titles"):
    for term in (other, short):
        if term and term.lower() != title.lower():
            aliases[code].add(term.lower())
data = [dict(code=code, title=title, skills=skills.get(code, []),
             activities=activities.get(code, []), aliases="|".join(sorted(aliases[code])))
        for code, title, _ in rows("Occupation Data")]
assert len(data) == len(set(row["code"] for row in data)) == 1016
print(len(data), len(skills), len(activities), sum(map(len, aliases.values())))
Path("lib/data/occupations.json").write_text("[\n"+",\n".join(
    json.dumps(row, ensure_ascii=False, separators=(",", ":")) for row in data)+"\n]\n")
