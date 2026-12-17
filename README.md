# LeakWatch

**Which districts warrant a closer look at MGNREGA spending?**

LeakWatch ranks district records by how unusual their spending and employment patterns are. A high score is a lead for further research. It cannot establish that funds were diverted.

![FY 2026 leaderboard with state and risk filters, a score range and district rankings](docs/screenshots/leaderboard.png)

## Following a district through the data

1. **Narrow the list.** Filter the leaderboard by state and risk band, then sort the scores or export the selection as CSV.
2. **Check the context.** Open a district to inspect the indicators behind its score. Use Compare to look at peer districts before drawing conclusions.
3. **Find the source records.** Review the district’s draft Right to Information request and check the authority and reporting period before using it.

[Scoring code](ml/score.py) · [Explanation code](ml/explain.py) · [Model card](docs/model-card.md) · [RTI templates](backend/services/rti.py)

![Methodology page with the anomaly detection overview and model contributions](docs/screenshots/methodology.png)

## Audit one score

Start with a district that ranks near the top. Compare its employment and spending indicators with a peer district, then inspect which features push the score upward. A useful follow-up is to check whether a surprising value reflects the denominator or a missing source record.

[Feature construction](ml/features.py) · [Model explanations](ml/explain.py) · [Feature tests](tests/test_features.py) · [Source-data fixture test](tests/test_real_fixture.py)

## Reproduce the leaderboard

For a first run, use the supplied scores and the default SQLite database. Python 3.12, Node.js 22 and npm are sufficient for this path.

**Terminal 1 · Load the snapshot and start FastAPI**

```sh
git clone https://github.com/samsaturn007-git/leakwatch-mgnrega.git
cd leakwatch-mgnrega
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m tools.hydrate_data
python -m backend.seed
python -m uvicorn backend.main:app --port 8000
```

Start with the defaults in [backend/config.py](backend/config.py). Copying `.env.example` switches the database connection to PostgreSQL. Leave it out for SQLite.

**Terminal 2 · From the repository root**

```sh
cd frontend
npm ci
npm run dev
```

Open the [leaderboard](http://localhost:3000/leaderboard) or inspect the [API schema](http://localhost:8000/docs). Keep port 3000 for the frontend so its origin matches the API defaults.

The bundled FY 2026 snapshot seeded **747 district scores across 34 states and union territories** locally. The overview and methodology pages include older summary figures. For this run, compare the leaderboard count with the seed command’s `scores_inserted` value.

## How the pieces fit

| Layer | Implementation |
| --- | --- |
| Data | [CSV snapshots](csv-reference/) restored by [hydrate_data](tools/hydrate_data.py), then loaded into SQLite by [backend.seed](backend/seed.py) |
| Analysis | pandas and scikit-learn for feature preparation and anomaly detection, SHAP for explanations |
| API | FastAPI, Pydantic and SQLAlchemy |
| Browser | Next.js, TypeScript, TanStack Query, Leaflet and Recharts |

The snapshot supports browsing without training. To regenerate scores, use [the retraining runbook](docs/runbook-retrain.md) and [bootstrap script](tools/bootstrap.sh) in a separate working copy. To run the Python tests, activate the virtual environment, install `requirements-dev.txt` with pip and run `python -m pytest`.

[MGNREGA portal](https://nrega.nic.in/) · [Snapshot file map](csv-reference/README.md) · [Project documentation](docs/README.md)
